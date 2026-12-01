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
