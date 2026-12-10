"""Unit tests for the Gamee-style promotional message engine."""

from core.promo import PROMO_GAMES, get_promo_card, list_promo_keys


def test_list_promo_keys():
    keys = list_promo_keys()
    assert "aviator" in keys
    assert "dino" in keys
    assert "tetris" in keys
    assert "space_invaders" in keys
    assert "knife_hit" in keys
    assert "fruit_slice" in keys
    assert "tictactoe" in keys
    assert "2048" in keys


def test_get_promo_card_fruit_slice():
    caption, banner, markup = get_promo_card("fruit_slice", bot_username="GhostPlaysBot", webapp_url="https://ghost.app")
    assert "FRUIT SLICE" in caption
    assert banner is not None
    assert banner.name == "fruit_promo.png"
    assert banner.exists()
    rows = markup.inline_keyboard
    assert len(rows) >= 3
    assert "https://ghost.app?game=fruit_slice" in rows[0][0].web_app.url


def test_get_promo_card_aviator():
    caption, banner, markup = get_promo_card("aviator", bot_username="GhostPlaysBot", webapp_url="https://ghost.app")
    assert "AVIATOR ROCKET" in caption
    assert "Crash or Cash Out" in caption
    assert banner is not None
    assert banner.name == "aviator_promo.png"
    assert banner.exists()

    # Buttons
    rows = markup.inline_keyboard
    assert len(rows) >= 3
    # Row 1: Direct launch
    assert rows[0][0].web_app is not None
    assert "https://ghost.app?game=aviator" in rows[0][0].web_app.url
    # Row 2: Challenge & Leaderboard
    assert rows[1][0].switch_inline_query == "challenge aviator"
    assert rows[1][1].callback_data == "menu:leaderboard"


def test_get_promo_card_dino():
    caption, banner, markup = get_promo_card("dino", bot_username="GhostPlaysBot", webapp_url="https://ghost.app")
    assert "CYBER DINO" in caption
    assert banner is not None
    assert banner.name == "dino_promo.png"
    assert banner.exists()
    rows = markup.inline_keyboard
    assert len(rows) >= 3
    assert "https://ghost.app?game=dino" in rows[0][0].web_app.url


def test_get_promo_card_aliases():
    # 'flipster' should map to aviator
    cap_flip, banner_flip, _ = get_promo_card("flipster")
    assert "AVIATOR ROCKET" in cap_flip

    # 'runner' should map to dino
    cap_run, banner_run, _ = get_promo_card("runner")
    assert "CYBER DINO" in cap_run

    # 'xo' should map to tictactoe
    cap_xo, banner_xo, _ = get_promo_card("xo")
    assert "XO BLITZ" in cap_xo


def test_fallback_when_no_webapp_url():
    caption, banner, markup = get_promo_card("tetris", bot_username="GhostPlaysBot", webapp_url="")
    rows = markup.inline_keyboard
    # Deep link when webapp_url is empty
    assert rows[0][0].url == "https://t.me/GhostPlaysBot?startapp=game_tetris"


def test_promo_banners_storage_crud():
    from core.storage import storage

    banners = storage.list_promo_banners()
    assert len(banners) >= 4
    # Check default seeded banners exist
    titles = [b["title"] for b in banners]
    assert "AVIATOR" in titles
    assert "DESERT RUNNER" in titles

    # Add a custom promo banner
    new_b = storage.add_promo_banner(
        title="SHEEP FIGHT 3D",
        badge="🔥 NEW RELEASE",
        badge2="● LIVE DUEL",
        description="Push opponent rams into their barn to win!",
        image_url="/static/thumbnails/sheep_thumb.png",
        game_url="/static/games/sheep_fight/index.html",
        game_title="Sheep Fight Royale",
        game_icon="🐑",
        bg_theme="slide-gold",
    )
    assert new_b["id"] is not None
    assert new_b["title"] == "SHEEP FIGHT 3D"

    # Verify update
    updated = storage.update_promo_banner(
        new_b["id"],
        title="SHEEP FIGHT ROYALE",
        badge="🏆 TOURNAMENT",
        description="Updated description",
        image_url="/static/thumbnails/sheep_thumb.png",
        game_url="/static/games/sheep_fight/index.html",
        game_title="Sheep Fight Royale",
        game_icon="🐑",
        bg_theme="slide-cyan",
    )
    assert updated["title"] == "SHEEP FIGHT ROYALE"
    assert updated["bg_theme"] == "slide-cyan"

    # Delete
    deleted = storage.delete_promo_banner(new_b["id"])
    assert deleted is True


def test_promo_ads_storage_crud():
    from core.storage import storage

    created = storage.add_promo_ad(
        title="Ghost VIP Video Offer",
        description="Watch 30s to earn coins!",
        ad_type="video_reward",
        media_url="/static/uploads/test_promo.mp4",
        target_url="https://example.com/offer",
        cta_label="Watch Now",
        skip_seconds=30,
        reward_coins=150,
        is_active=1,
    )
    assert created["id"] is not None
    assert created["title"] == "Ghost VIP Video Offer"
    assert created["ad_type"] == "video_reward"
    assert created["reward_coins"] == 150

    active_ads = storage.list_promo_ads(only_active=True)
    assert any(int(a["id"]) == int(created["id"]) for a in active_ads)

    updated = storage.update_promo_ad(created["id"], is_active=0, reward_coins=200)
    assert updated is not None
    assert updated["is_active"] == 0
    assert updated["reward_coins"] == 200

    assert storage.delete_promo_ad(created["id"]) is True


def test_postgres_cursor_wrapper_returning_id_and_rowcount():
    from core.storage import PostgresCursorWrapper

    class _FakeCursor:
        def __init__(self):
            self.last_sql = ""
            self.last_params = ()
            self.rowcount = 1

        def execute(self, sql, params=()):
            self.last_sql = sql
            self.last_params = params

        def fetchone(self):
            return {"id": 42}

        def fetchall(self):
            return []

    for table in ("promo_ads", "promo_banners", "subscribe_tasks", "tournaments"):
        fake = _FakeCursor()
        cur = PostgresCursorWrapper(fake)
        cur.execute(f"  INSERT INTO {table} (title) VALUES (?)", ("Test",))
        assert fake.last_sql.endswith(" RETURNING id")
        assert "%s" in fake.last_sql
        assert cur.lastrowid == 42

    fake_del = _FakeCursor()
    fake_del.rowcount = 1
    del_cur = PostgresCursorWrapper(fake_del)
    del_cur.execute("DELETE FROM promo_ads WHERE id = ?", (42,))
    assert "RETURNING" not in fake_del.last_sql
    assert del_cur.rowcount == 1

    # Literal '%' in SQL combined with '?' params must escape to '%%' for psycopg2
    fake_like = _FakeCursor()
    like_cur = PostgresCursorWrapper(fake_like)
    like_cur.execute("SELECT user_id FROM players WHERE user_id NOT LIKE 'ai_%' LIMIT ?", (10,))
    assert "NOT LIKE 'ai_%%'" in fake_like.last_sql
    assert fake_like.last_sql.endswith("LIMIT %s")
    assert fake_like.last_params == (10,)


def test_uploaded_media_persistence_and_range_streaming():
    import os
    os.environ["TESTING"] = "1"
    from starlette.requests import Request
    from webapp.server import (
        UPLOAD_DIR,
        _persist_uploaded_media,
        _serve_media_with_range,
    )

    payload = b"0123456789ABCDEF"
    res = _persist_uploaded_media("promo_clip.mp4", "video/mp4", payload)
    assert res["url"].startswith("/api/media/")
    fname = res["filename"]
    disk_file = UPLOAD_DIR / fname
    assert disk_file.exists()

    try:
        # Remove local file to simulate ephemeral container restart (Render)
        disk_file.unlink()
        assert not disk_file.exists()

        # Should recover seamlessly from DB
        req_full = Request({"type": "http", "method": "GET", "path": f"/api/media/{fname}", "headers": []})
        r_full = _serve_media_with_range(req_full, fname)
        assert r_full.status_code == 200
        assert r_full.body == payload
        assert r_full.headers.get("accept-ranges") == "bytes"
        assert "video/mp4" in (r_full.media_type or "")

        # Range request (206 Partial Content) required for HTML5 <video> streaming
        req_rng = Request(
            {"type": "http", "method": "GET", "path": f"/static/uploads/{fname}", "headers": [(b"range", b"bytes=2-5")]}
        )
        r_range = _serve_media_with_range(req_rng, fname)
        assert r_range.status_code == 206
        assert r_range.body == b"2345"
        assert r_range.headers.get("content-range") == f"bytes 2-5/{len(payload)}"
    finally:
        if disk_file.exists():
            disk_file.unlink()


def _run_async_direct(coro):
    try:
        while True:
            coro.send(None)
    except StopIteration as stop:
        return stop.value


def test_premier_tier_and_auto_fullscreen_ads_settings(tmp_path, monkeypatch):
    import os
    os.environ["TESTING"] = "1"
    from config import ADMIN_SECRET
    from core import storage as storage_mod
    from core.storage import GameStorage
    from webapp import server as webapp_server

    monkeypatch.setattr(storage_mod, "DATABASE_URL", "")
    test_db = GameStorage(tmp_path / "premier_ads.db")
    monkeypatch.setattr(webapp_server, "storage", test_db)

    uid = "test_premier_user_999"
    prof = test_db.upsert_player(uid, "Free Tester", "freetest")
    assert prof["is_premier"] is False

    # Recording a premier pack upgrades user to Premier
    rec = test_db.record_star_payment(
        user_id=uid,
        charge_id="test_chg_vip_1",
        stars_amount=1,
        coins_credited=0,
        pack_id="pack_vip_premier",
    )
    assert rec["is_premier"] is True
    upgraded = test_db.get_player(uid)
    assert upgraded is not None and upgraded["is_premier"] is True

    # Reverting to Free works cleanly
    reverted = test_db.set_player_premier(uid, False)
    assert reverted["is_premier"] is False

    # Public ads config includes auto_fullscreen_ads flag
    cfg = _run_async_direct(webapp_server.get_public_ads_config())
    assert cfg["auto_fullscreen_ads"] is True

    # Admin toggles auto_fullscreen_ads OFF -> reflected publicly
    t_res = _run_async_direct(
        webapp_server.toggle_admin_auto_fullscreen_ads(
            webapp_server.ToggleSettingRequest(enabled=False, user_id="admin", admin_secret=ADMIN_SECRET)
        )
    )
    assert t_res["auto_fullscreen_ads"] is False
    assert _run_async_direct(webapp_server.get_public_ads_config())["auto_fullscreen_ads"] is False

    # /api/auth returns Free tier initially, then /api/admin/premier upgrades to Premier
    auth_free = _run_async_direct(
        webapp_server.auth(webapp_server.AuthRequest(init_data="", guest_id=uid, guest_name="Free Tester"))
    )
    assert auth_free["is_premier"] is False

    adm_prem = _run_async_direct(
        webapp_server.admin_set_premier(
            webapp_server.AdminPremierRequest(
                target_user_id=uid, is_premier=True, user_id="admin", admin_secret=ADMIN_SECRET
            )
        )
    )
    assert adm_prem["is_premier"] is True

    auth_prem = _run_async_direct(
        webapp_server.auth(webapp_server.AuthRequest(init_data="", guest_id=uid, guest_name="Free Tester"))
    )
    assert auth_prem["is_premier"] is True

    # Premier coin activation works cleanly for a Free user with enough coins
    free_uid = "test_coin_premier_777"
    test_db.upsert_player(free_uid, "Coin Tester", "cointest")
    act = _run_async_direct(
        webapp_server.activate_premier_tier(
            webapp_server.PremierActivateRequest(init_data="", guest_id=free_uid, guest_name="Coin Tester", method="coins")
        )
    )
    assert act["is_premier"] is True


def test_official_robot_qr_shop_config(tmp_path, monkeypatch):
    import os
    from pathlib import Path
    os.environ["TESTING"] = "1"
    from config import ADMIN_SECRET
    from core import storage as storage_mod
    from core.storage import GameStorage
    from webapp import server as webapp_server

    monkeypatch.setattr(storage_mod, "DATABASE_URL", "")
    test_db = GameStorage(tmp_path / "shop_qr.db")
    monkeypatch.setattr(webapp_server, "storage", test_db)

    # Fresh DB uses official GPay OKSBI UPI ID and merchant name
    cfg = _run_async_direct(webapp_server.get_shop_config())
    assert cfg["upi_id"] == "keshavpatel3690-1@oksbi"
    assert cfg["upi_name"] == "Keshav Patel"

    # Legacy or arbitrary stale DB values migrate cleanly to official GPay OKSBI
    for stale_val in ("patelkeshav@upi", "oldrandom@ybl", ""):
        test_db.set_setting("upi_id", stale_val)
        migrated_cfg = _run_async_direct(webapp_server.get_shop_config())
        assert migrated_cfg["upi_id"] == "keshavpatel3690-1@oksbi"
        migrated_pricing = _run_async_direct(
            webapp_server.get_admin_pricing(user_id="admin", admin_secret=ADMIN_SECRET)
        )
        assert migrated_pricing["upi_id"] == "keshavpatel3690-1@oksbi"

    # Switching to official alternate UPI preserves explicit value
    test_db.set_setting("upi_id", "9131201107@upi")
    alt_cfg = _run_async_direct(webapp_server.get_shop_config())
    assert alt_cfg["upi_id"] == "9131201107@upi"

    # Attempting to overwrite UPI ID with an unverified address is blocked (HTTP 400)
    import pytest
    from fastapi import HTTPException
    with pytest.raises(HTTPException) as exc_info:
        _run_async_direct(
            webapp_server.update_admin_pricing(
                webapp_server.PricingUpdateRequest(
                    upi_id="hacker@ybl",
                    user_id="admin",
                    admin_secret=ADMIN_SECRET,
                )
            )
        )
    assert exc_info.value.status_code == 400

    # Admin can update global game_speed_multiplier and read it back via shop config
    spd_res = _run_async_direct(
        webapp_server.update_admin_pricing(
            webapp_server.PricingUpdateRequest(
                game_speed_multiplier=0.75,
                user_id="admin",
                admin_secret=ADMIN_SECRET,
            )
        )
    )
    assert spd_res["feature_pricing"]["game_speed_multiplier"] == 0.75
    assert _run_async_direct(webapp_server.get_shop_config())["feature_pricing"]["game_speed_multiplier"] == 0.75

    # Both static Robot QR assets exist on disk and old qrserver random generator is gone
    root = Path(__file__).resolve().parent.parent
    assert (root / "webapp" / "static" / "qr" / "keshav_official_qr_1_robot.png").is_file()
    assert (root / "webapp" / "static" / "qr" / "keshav_official_qr_2_robot.png").is_file()
    app_js = (root / "webapp" / "static" / "app.js").read_text(encoding="utf-8")
    assert "api.qrserver.com" not in app_js
    assert "patelkeshav@upi" not in app_js
