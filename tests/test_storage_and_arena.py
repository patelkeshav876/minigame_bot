"""Integration tests for GameStorage, Telegram initData auth, AI, spectators, and Mini App Arena."""

import asyncio
import hashlib
import hmac
import json
import os
import sys
import time
from urllib.parse import urlencode

os.environ["TESTING"] = "1"
if sys.platform == "win32":
    asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())

import httpx

from config import ADMIN_SECRET
from core.storage import GameStorage
from core.telegram_utils import verify_telegram_init_data
from webapp import server as webapp_server
from webapp.arena_manager import ArenaManager


class FakeWebSocket:
    """Minimal async WebSocket test double matching FastAPI's WebSocket interface."""

    def __init__(self) -> None:
        self.accepted = False
        self.closed = False
        self.sent: list[dict] = []

    async def accept(self) -> None:
        self.accepted = True

    async def send_json(self, payload: dict) -> None:
        self.sent.append(payload)

    async def close(self) -> None:
        self.closed = True


def _signed_init_data(bot_token: str, auth_date: int) -> str:
    user_json = json.dumps({"id": 42, "first_name": "Tester", "username": "tester"})
    params = {"auth_date": str(auth_date), "query_id": "AAH", "user": user_json}
    data_check = "\n".join(f"{k}={v}" for k, v in sorted(params.items()))
    secret = hmac.new(b"WebAppData", bot_token.encode(), hashlib.sha256).digest()
    sig = hmac.new(secret, data_check.encode(), hashlib.sha256).hexdigest()
    return urlencode({**params, "hash": sig})


def test_verify_telegram_init_data():
    bot_token = "123456:TEST_TOKEN"
    now = int(time.time())
    fresh = _signed_init_data(bot_token, now)
    parsed = verify_telegram_init_data(fresh, bot_token)
    assert parsed is not None
    assert parsed["id"] == 42
    assert verify_telegram_init_data(fresh + "tamper", bot_token) is None

    # Expired auth_date (>24h old) must be rejected
    expired = _signed_init_data(bot_token, now - 100000)
    assert verify_telegram_init_data(expired, bot_token) is None


def test_storage_per_game_elo_xp_and_history(tmp_path):
    db = GameStorage(tmp_path / "test.db")
    db.upsert_player(1, "Alice")
    db.upsert_player(2, "Bob")
    mid = db.create_match("chess", {"fen": "start"})

    res1 = db.record_two_player_result(mid, 1, 2, 1, game_type="chess", reason="Checkmate")
    assert res1 is not None
    assert res1["1"]["new_elo"] > 1200.0
    assert res1["2"]["new_elo"] < 1200.0

    # Calling a second time for the same match must be ignored
    assert db.record_two_player_result(mid, 1, 2, 1, game_type="chess") is None

    # Per-game ELO separation: Tic-Tac-Toe rating stays 1200 even after winning Chess
    assert db.get_game_elo(1, "chess") > 1200.0
    assert db.get_game_elo(1, "tictactoe") == 1200.0

    alice = db.get_player(1)
    assert alice is not None
    assert alice["xp"] == 50
    assert len(db.get_match_history(1)) == 1
    assert db.get_leaderboard(game_type="chess")[0]["display_name"] == "Alice"
    assert db.get_leaderboard(game_type="tictactoe") == []
    assert "1" in db.list_all_player_ids()
    assert "2" in db.list_all_player_ids()


def test_miniapp_http_routes(tmp_path, monkeypatch):
    test_db = GameStorage(tmp_path / "http.db")
    test_arena = ArenaManager(test_db)
    monkeypatch.setattr(webapp_server, "storage", test_db)
    monkeypatch.setattr(webapp_server, "arena", test_arena)

    async def run_http():
        client_kwargs = {"base_url": "http://test"}
        if hasattr(httpx, "ASGITransport"):
            client_kwargs["transport"] = httpx.ASGITransport(app=webapp_server.app)
        else:
            client_kwargs["app"] = webapp_server.app
        async with httpx.AsyncClient(**client_kwargs) as client:
            assert (await client.get("/api/health")).json() == {"status": "ok"}
            assert (await client.get("/")).status_code == 200

            auth_res = (
                await client.post(
                    "/api/auth",
                    json={"init_data": "", "guest_id": "u1", "guest_name": "Alice"},
                )
            ).json()
            assert auth_res["profile"]["display_name"] == "Alice"

            r1 = (
                await client.post(
                    "/api/rooms",
                    json={
                        "game_type": "othello",
                        "user_id": "u1",
                        "name": "Alice",
                        "quick_match": True,
                    },
                )
            ).json()["room"]
            r2 = (
                await client.post(
                    "/api/rooms",
                    json={
                        "game_type": "othello",
                        "user_id": "u2",
                        "name": "Bob",
                        "quick_match": True,
                    },
                )
            ).json()["room"]

            assert r1["room_id"] == r2["room_id"]
            assert r2["status"] == "active"
            assert (await client.get("/api/rooms")).json()["rooms"][0]["game_type"] == "othello"
            assert (await client.get("/api/profile/u1")).status_code == 200
            assert (await client.get("/api/leaderboard?game_type=othello")).json()["players"] == []
        await test_arena.stop()

    asyncio.run(run_http())


def test_arena_othello_spectator_and_ai(tmp_path):
    test_db = GameStorage(tmp_path / "ws.db")

    async def run_arena():
        mgr = ArenaManager(test_db)
        # 1. PvP Othello with a spectator
        r1 = await mgr.quick_match("othello", "u1", "Alice")
        r2 = await mgr.quick_match("othello", "u2", "Bob")
        assert r1.room_id == r2.room_id

        ws1, ws2, spec = FakeWebSocket(), FakeWebSocket(), FakeWebSocket()
        room = await mgr.connect_ws(r1.room_id, "u1", "Alice", ws1)
        await mgr.connect_ws(r1.room_id, "u2", "Bob", ws2)
        await mgr.connect_ws(r1.room_id, "u3", "Watcher", spec)
        assert room is not None
        assert len(room.spectators) == 1

        # Spectator move must be ignored
        await mgr.handle_ws_message(room, "u3", {"type": "move", "row": 2, "col": 3})
        assert room.turn_role == "B"

        # Alice plays Black (2, 3), flipping (3, 3)
        await mgr.handle_ws_message(room, "u1", {"type": "move", "row": 2, "col": 3})
        assert room.state["board"][3][3] == "B"
        assert room.turn_role == "W"
        assert spec.sent[-1]["room"]["counts"]["B"] == 4

        # 2. Solo AI practice match in Tic-Tac-Toe
        ai_room = await mgr.create_or_join_room("tictactoe", "u1", "Alice", vs_ai=True)
        ai_ws = FakeWebSocket()
        await mgr.connect_ws(ai_room.room_id, "u1", "Alice", ai_ws)
        await mgr.handle_ws_message(ai_room, "u1", {"type": "move", "index": 0})
        # AI should have immediately made a counter-move
        assert sum(1 for c in ai_room.state["board"] if c != "") == 2
        # Human chess/ttt ELO stays untouched by AI matches
        assert test_db.get_game_elo("u1", "tictactoe") == 1200.0

        # 3. Virus breaker multiplayer arena room & in-game chat
        vb_room = await mgr.create_or_join_room("virus_breaker", "u1", "Alice", vs_ai=True)
        assert vb_room.game_type == "virus_breaker"
        assert vb_room.status == "active"
        vb_ws1 = FakeWebSocket()
        await mgr.connect_ws(vb_room.room_id, "u1", "Alice", vb_ws1)
        # Send in-game chat message
        await mgr.handle_ws_message(vb_room, "u1", {"type": "chat", "text": "Good luck!"})
        assert any(m.get("type") == "chat" and m.get("text") == "Good luck!" for m in vb_ws1.sent)
        # Score update
        await mgr.handle_ws_message(vb_room, "u1", {"type": "score_update", "score": 250, "level": 2})
        assert vb_room.state["p1_score"] == 250
        assert vb_room.state["p1_level"] == 2

        await mgr.stop()

    asyncio.run(run_arena())


def test_custom_games_admin_api(tmp_path, monkeypatch):
    test_db = GameStorage(tmp_path / "custom.db")
    monkeypatch.setattr(webapp_server, "storage", test_db)

    async def run_test():
        client_kwargs = {"base_url": "http://test"}
        if hasattr(httpx, "ASGITransport"):
            client_kwargs["transport"] = httpx.ASGITransport(app=webapp_server.app)
        else:
            client_kwargs["app"] = webapp_server.app
        async with httpx.AsyncClient(**client_kwargs) as client:
            # 1. Reject invalid non-https/non-localhost URLs
            bad = await client.post(
                "/api/admin/games",
                json={"title": "Bad", "url": "ftp://bad.com", "admin_secret": ADMIN_SECRET},
            )
            assert bad.status_code == 400

            # 2. Add valid custom game
            res = await client.post(
                "/api/admin/games",
                json={
                    "title": "Space Blaster",
                    "url": "https://games.example.com/space",
                    "icon": "🚀",
                    "description": "Retro space arcade",
                    "admin_secret": ADMIN_SECRET,
                },
            )
            assert res.status_code == 200
            game_id = res.json()["game"]["id"]

            # 3. Update existing game logo & title
            put_res = await client.put(
                f"/api/admin/games/{game_id}",
                json={
                    "title": "Space Blaster 3D",
                    "url": "https://games.example.com/space",
                    "icon": "🛸",
                    "image_url": "/static/thumbnails/custom_test.png",
                    "description": "Updated 3D arcade",
                    "admin_secret": ADMIN_SECRET,
                },
            )
            assert put_res.status_code == 200
            assert put_res.json()["game"]["title"] == "Space Blaster 3D"
            assert put_res.json()["game"]["image_url"] == "/static/thumbnails/custom_test.png"

            # 4. List active custom games
            list_res = await client.get("/api/custom-games")
            assert list_res.status_code == 200
            games = list_res.json()["games"]
            assert any(g["title"] == "Space Blaster 3D" for g in games)

            # 5. Delete custom game
            del_res = await client.delete(
                f"/api/admin/games/{game_id}?admin_secret={ADMIN_SECRET}"
            )
            assert del_res.status_code == 200

    asyncio.run(run_test())


def test_storage_tournaments_members_overall_ranking_and_coin_clamping(tmp_path, monkeypatch):
    from core import storage as storage_mod

    monkeypatch.setattr(storage_mod, "DATABASE_URL", "")
    test_db = GameStorage(tmp_path / "tournaments_members.db")
    monkeypatch.setattr(webapp_server, "storage", test_db)

    # Ensure portable ANSI CASE clamping in add_player_coins works for negative & positive deltas
    bal_neg = test_db.add_player_coins("u_clamp", -5000)
    assert bal_neg == 0
    bal_pos = test_db.add_player_coins("u_clamp", 250)
    assert bal_pos == 250

    async def run_http():
        client_kwargs = {"base_url": "http://test"}
        if hasattr(httpx, "ASGITransport"):
            client_kwargs["transport"] = httpx.ASGITransport(app=webapp_server.app)
        else:
            client_kwargs["app"] = webapp_server.app
        async with httpx.AsyncClient(**client_kwargs) as client:
            # Register real member + AI sentinel row (AI must stay hidden from Members & Overall)
            test_db.upsert_player("ai_easy", "Arena AI", "")
            auth_res = await client.post(
                "/api/auth",
                json={"init_data": "", "guest_id": "mem_101", "guest_name": "KeshavTest"},
            )
            assert auth_res.status_code == 200

            # Members endpoint returns registered human players even with 0 PvP matches
            m_res = await client.get("/api/members")
            assert m_res.status_code == 200
            members = m_res.json()["members"]
            member_ids = {m["user_id"] for m in members}
            assert "mem_101" in member_ids
            assert "ai_easy" not in member_ids

            # Overall ranking falls back cleanly to active human players when 0 PvP matches exist
            lb_res = await client.get("/api/leaderboard?game_type=overall")
            assert lb_res.status_code == 200
            lb_ids = {p["user_id"] for p in lb_res.json()["players"]}
            assert "mem_101" in lb_ids
            assert "ai_easy" not in lb_ids

            # Per-game leaderboard stays empty until matches complete in that game
            chess_lb = await client.get("/api/leaderboard?game_type=chess")
            assert chess_lb.status_code == 200
            assert chess_lb.json()["players"] == []

            # Public tournaments load & joining invokes storage.ensure_player without AttributeError
            t_res = await client.get("/api/tournaments")
            assert t_res.status_code == 200
            tournaments = t_res.json()["tournaments"]
            assert len(tournaments) >= 4
            free_t = next((t for t in tournaments if int(t.get("entry_fee", 0)) == 0), tournaments[0])

            join_res = await client.post(
                f"/api/tournaments/{free_t['id']}/join",
                json={"user_id": "new_tourney_u", "display_name": "TourneyRunner"},
            )
            assert join_res.status_code == 200
            assert join_res.json()["ok"] is True

            st_res = await client.get("/api/storage/status")
            assert st_res.status_code == 200
            st_data = st_res.json()
            assert st_data["ok"] is True
            assert st_data["tournaments"] >= 4
            assert st_data["members"] >= 2

    asyncio.run(run_http())


def test_storage_startup_fallback_and_runtime_pg_retry(tmp_path, monkeypatch):
    from core import storage as storage_mod

    # 1. If PostgreSQL fails at startup, SQLite schema must still be initialized with tables & seeds
    monkeypatch.setattr(storage_mod, "DATABASE_URL", "postgresql://user:pass@invalid.localhost:5432/db")

    def always_fail(self):
        raise RuntimeError("Simulated cold boot timeout")

    monkeypatch.setattr(GameStorage, "_build_pg_pool", always_fail)
    db = GameStorage(tmp_path / "fallback_boot.db")
    assert db.is_postgres is False
    assert db._sqlite_ready is True
    assert len(db.list_tournaments()) >= 4

    # 2. If Postgres initialized cleanly (_pg_ready=True), transient runtime glitch retries & preserves Postgres
    attempts = {"n": 0}

    class _FakeCur:
        def execute(self, sql):
            pass

        def close(self):
            pass

    class _FakeRawConn:
        closed = 0

        def cursor(self):
            return _FakeCur()

        def rollback(self):
            pass

        def commit(self):
            pass

        def close(self):
            pass

    class _FakePool:
        def __init__(self):
            self.conn = _FakeRawConn()

        def getconn(self):
            return self.conn

        def putconn(self, c, close=False):
            pass

        def closeall(self):
            pass

    def flaky_pool(self):
        attempts["n"] += 1
        if attempts["n"] == 1:
            raise RuntimeError("Transient pooler drop")
        return _FakePool()

    monkeypatch.setattr(GameStorage, "_build_pg_pool", flaky_pool)
    db._use_postgres = True
    db._pg_ready = True
    db._pg_pool = None
    with db._connect() as wrapper:
        assert wrapper is not None
    assert db.is_postgres is True
    assert attempts["n"] == 2


def test_structured_player_public_ids_and_admin_lookup(tmp_path, monkeypatch):
    import sqlite3
    from core import storage as storage_mod

    monkeypatch.setattr(storage_mod, "DATABASE_URL", "")
    db_file = tmp_path / "legacy_players.db"

    # Simulate pre-existing legacy DB rows without public_id / player_num
    raw = sqlite3.connect(db_file)
    raw.execute(
        """
        CREATE TABLE players (
            user_id TEXT PRIMARY KEY,
            username TEXT NOT NULL DEFAULT '',
            display_name TEXT NOT NULL DEFAULT 'Player',
            elo REAL NOT NULL DEFAULT 1200.0,
            xp INTEGER NOT NULL DEFAULT 0,
            coins INTEGER NOT NULL DEFAULT 1000,
            stars_spent INTEGER NOT NULL DEFAULT 0,
            is_premier INTEGER NOT NULL DEFAULT 0,
            wins INTEGER NOT NULL DEFAULT 0,
            losses INTEGER NOT NULL DEFAULT 0,
            draws INTEGER NOT NULL DEFAULT 0,
            updated_at REAL NOT NULL
        )
        """
    )
    raw.execute(
        "INSERT INTO players (user_id, username, display_name, updated_at) VALUES (?, ?, ?, ?)",
        ("1446312281", "keshav", "Keshav", 1000.0),
    )
    raw.execute(
        "INSERT INTO players (user_id, username, display_name, updated_at) VALUES (?, ?, ?, ?)",
        ("g_web88", "", "WebGuest", 1005.0),
    )
    raw.commit()
    raw.close()

    test_db = GameStorage(db_file)
    monkeypatch.setattr(webapp_server, "storage", test_db)

    p_tg = test_db.get_player("1446312281")
    p_wb = test_db.get_player("g_web88")
    assert p_tg is not None and p_wb is not None
    assert p_tg["public_id"].startswith("GP-TG-000001-")
    assert p_wb["public_id"].startswith("GP-WB-000002-")
    assert len(p_tg["public_id"]) == 15

    # Subsequent upsert keeps exact same immutable public_id
    p_tg_again = test_db.upsert_player("1446312281", "Keshav Updated", "keshav")
    assert p_tg_again["public_id"] == p_tg["public_id"]

    # New registration increments sequence cleanly
    p_new = test_db.upsert_player("99887766", "Nova", "nova_gg")
    assert p_new["public_id"].startswith("GP-TG-000003-")

    # Multi-format find_player resolution
    assert test_db.find_player(p_tg["public_id"])["user_id"] == "1446312281"
    compact_lower = p_tg["public_id"].replace("-", "").lower()
    assert test_db.find_player(compact_lower)["user_id"] == "1446312281"
    assert test_db.find_player("#1")["user_id"] == "1446312281"
    assert test_db.find_player("@nova_gg")["user_id"] == "99887766"

    async def run_http():
        client_kwargs = {"base_url": "http://test"}
        if hasattr(httpx, "ASGITransport"):
            client_kwargs["transport"] = httpx.ASGITransport(app=webapp_server.app)
        else:
            client_kwargs["app"] = webapp_server.app
        async with httpx.AsyncClient(**client_kwargs) as client:
            # Profile lookup accepts structured GP-... ID
            prof_res = await client.get(f"/api/profile/{p_tg['public_id']}")
            assert prof_res.status_code == 200
            assert prof_res.json()["profile"]["user_id"] == "1446312281"

            # Admin search forbidden without secret
            unauth = await client.get("/api/admin/players/search?q=GP-WB")
            assert unauth.status_code == 403

            # Admin search finds web guest by structured ID fragment
            srch = await client.get(f"/api/admin/players/search?q=GP-WB-000002&admin_secret={ADMIN_SECRET}")
            assert srch.status_code == 200
            found = srch.json()["players"]
            assert len(found) == 1
            assert found[0]["user_id"] == "g_web88"

            # Unknown GP-... ID returns 404 rather than inserting bogus player row
            missing_prem = await client.post(
                "/api/admin/premier",
                json={"target_user_id": "GP-TG-999999-ZZ", "is_premier": True, "admin_secret": ADMIN_SECRET},
            )
            assert missing_prem.status_code == 404

            # Grant Premier & +500 Coins directly via structured GP-... ID
            ok_prem = await client.post(
                "/api/admin/premier",
                json={"target_user_id": p_wb["public_id"], "is_premier": True, "admin_secret": ADMIN_SECRET},
            )
            assert ok_prem.status_code == 200
            assert ok_prem.json()["is_premier"] is True

            ok_coins = await client.post(
                "/api/admin/players/coins",
                json={"target_user_id": p_wb["public_id"], "delta": 500, "admin_secret": ADMIN_SECRET},
            )
            assert ok_coins.status_code == 200
            assert ok_coins.json()["coins"] == 1500

    asyncio.run(run_http())
