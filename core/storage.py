"""SQLite-backed match storage, per-game ELO ratings, XP/levels, and match history."""

from __future__ import annotations

import base64
import hashlib
import json
import logging
import re
import secrets
import sqlite3
import threading
import time
import urllib.parse
from pathlib import Path
from typing import Any

from config import DATABASE_URL, DB_PATH

logger = logging.getLogger(__name__)

RANK_TIERS = [
    (1800, "Master", "👑"),
    (1600, "Diamond", "💎"),
    (1450, "Platinum", "💠"),
    (1300, "Gold", "🥇"),
    (1150, "Silver", "🥈"),
    (0, "Bronze", "🥉"),
]


def get_rank_tier(elo: float) -> dict[str, str]:
    for threshold, name, icon in RANK_TIERS:
        if elo >= threshold:
            return {"name": name, "icon": icon}
    return {"name": "Bronze", "icon": "🥉"}


_ID_CHECK_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"


def format_public_player_id(user_id: int | str, player_num: int) -> str:
    """Build a structured Ghost Plays ID: GP-{TG|WB|AI}-{000001}-{CHK}."""
    uid = str(user_id or "").strip()
    if uid.startswith("ai_"):
        origin = "AI"
    elif uid.isdigit():
        origin = "TG"
    else:
        origin = "WB"
    seq = max(1, int(player_num or 1))
    digest = hashlib.sha256(f"{uid}:{seq}:ghostplays".encode("utf-8")).digest()
    chk = (
        _ID_CHECK_ALPHABET[digest[0] % len(_ID_CHECK_ALPHABET)]
        + _ID_CHECK_ALPHABET[digest[1] % len(_ID_CHECK_ALPHABET)]
    )
    return f"GP-{origin}-{seq:06d}-{chk}"


def xp_for_level(level: int) -> int:
    return 100 * level


def compute_level(xp: int) -> tuple[int, int, int]:
    """Return (level, xp_into_level, xp_needed_for_next)."""
    lvl = 1
    rem = max(0, xp)
    while rem >= xp_for_level(lvl):
        rem -= xp_for_level(lvl)
        lvl += 1
    return lvl, rem, xp_for_level(lvl)


DEFAULT_HTML5_GAMES: list[tuple[str, str, str, str, str]] = [
    # ⚡ High-Stakes Duel & Personal Wager
    ("Aviator Rocket", "/static/games/aviator/index.html", "🚀", "High-stakes rocket multiplier curve! Cash out before the blast", "/static/thumbnails/aviator_thumb.png"),

    # 🕹️ Arcade Classics (Self-Hosted & 100% Working)
    ("Neon Snake 3D", "/static/games/snake/index.html", "🐍", "3D cyber slither with glowing energy crystals", "/static/thumbnails/snake_thumb.png"),
    ("Brick Breaker", "/static/games/breakout/index.html", "🧱", "Smash neon bricks with bouncing ball", ""),
    ("Retro Tetris", "/static/games/tetris/index.html", "🧩", "Falling tetromino block puzzle", "/static/banners/tetris_promo.png"),
    ("T-Rex Cyber Run", "/static/games/dino/index.html", "🦖", "3D-style endless neon desert runner with energy pickups", "/static/thumbnails/dino_thumb.png"),
    ("Neon Pong", "/static/games/pong/index.html", "🏓", "Fast table tennis rally against AI", ""),
    ("Galaxy Defender 3D", "/static/games/space_invaders/index.html", "🚀", "3D space fighter starship blasting alien swarms", "/static/thumbnails/galaxy_thumb.png"),
    ("Fruit Slicer", "/static/games/fruit_slice/index.html", "🍉", "Slice flying fruits with swipe blades", "/static/thumbnails/fruit_thumb.png"),
    ("Knife Master", "/static/games/knife_hit/index.html", "🗡️", "Throw knives into rotating target log", "/static/thumbnails/knife_thumb.png"),
    ("Sheep Fight Royale", "/static/games/sheep_fight/index.html", "🐑", "Hago 1v1 sheep pushing battle arena", "/static/thumbnails/sheep_thumb.png"),
    ("Whack-a-Ghost", "/static/games/whack_a_mole/index.html", "🔨", "Test reaction time whacking popping ghosts", ""),
    ("Helix Drop", "/static/games/helix_jump/index.html", "🌀", "Bounce ball through gaps in rotating tower", ""),
    ("Tower Stack", "/static/games/tower_stack/index.html", "🏢", "Slice and stack tower blocks as high as you can", ""),
    ("Neon Pinball", "/static/games/pinball/index.html", "🪩", "Arcade pinball with flippers & bumpers", ""),
    ("Space Race", "/static/games/space_race/index.html", "🚀", "Shoot asteroid obstacles & upgrade spaceship stats", "/static/thumbnails/space_race_thumb.png"),
    ("Chintu's Royal Run", "/static/games/indian_mario/index.html", "👳", "Indian Mario platformer with spicy chili attacks & laddoos", "/static/thumbnails/indian_mario_thumb.png"),
    ("Plinko Fortune", "/static/games/plinko/index.html", "🪙", "Lucky drop coin board with 100x center jackpot", "/static/thumbnails/plinko_thumb.png"),
    ("Virus Breaker", "/static/games/virus_breaker/index.html", "👾", "Modern spaceship blaster popping bouncing virus swarms", "/static/thumbnails/virus_thumb.png"),

    # 🧩 Puzzle & Brain (Self-Hosted)
    ("Roll the Ball", "/static/games/roll_ball/index.html", "🪵", "Slide wooden track tiles to roll ball into goal", "/static/thumbnails/roll_ball_thumb.png"),
    ("2048 Classic", "/static/games/2048/index.html", "🔢", "Slide tiles to merge and reach 2048!", "/static/banners/puzzle2048_promo.png"),
    ("Wordle Guess", "/static/games/wordle/index.html", "🟩", "Guess secret 5-letter word in 6 attempts", ""),
    ("Sudoku Master", "/static/games/sudoku/index.html", "🧩", "Classic 9x9 number placement logic grid", ""),
    ("15-Puzzle Slider", "/static/games/sliding_puzzle/index.html", "🔲", "Classic sliding numbered block puzzle", ""),
    ("Color Flood", "/static/games/color_flood/index.html", "🎨", "Flood-fill the board with one color", ""),
    ("Emoji Memory", "/static/games/memory/index.html", "🧠", "Flip and match pairs of hidden cards", ""),
    ("Simon Memory", "/static/games/simon/index.html", "🔔", "Repeat growing sequence of lights & sounds", ""),

    # 🃏 Cards & Board Classics (Self-Hosted)
    ("UNO Classic Arena", "/static/games/uno/index.html", "🃏", "Classic 1v1 UNO card battle against AI with wild cards", "/static/thumbnails/uno_thumb.png"),
    ("8-Ball Billiards", "/static/games/billiards/index.html", "🎱", "Pocket balls with realistic pool physics", ""),
    ("Connect 4 Arena", "/static/games/connect4/index.html", "🔴", "Align 4 chips in a row against AI", "/static/thumbnails/connect4_thumb.png"),
    ("Checkers Classic", "/static/games/checkers/index.html", "⚪", "Jump and capture enemy checkers to king", ""),
    ("Neon Tic-Tac-Toe", "/static/games/tictactoe/index.html", "❌", "Glowing neon 3x3 XO against unbeatable AI", "/static/thumbnails/xo_thumb.png"),
    ("Klondike Solitaire", "/static/games/solitaire/index.html", "🃏", "World's most popular single-player card game", ""),
    ("Cyber Speed Typer", "/static/games/speed_typer/index.html", "⌨️", "Test and improve your words-per-minute typing", ""),
]

DEFAULT_PROMO_BANNERS = [
    (
        "AVIATOR",
        "🔥 HIGH STAKES",
        "● 32 FLYING",
        "Ride the rocket & cash out before the crash to win multipliers!",
        "/static/banners/aviator_promo.png",
        "/static/games/aviator/index.html",
        "Aviator Rocket",
        "🚀",
        "slide-aviator",
        0,
    ),
    (
        "DESERT RUNNER",
        "⚡ TOP SPEED",
        "● ARCADE",
        "Dodge desert cacti & laser pterodactyls in this turbo reflex sprint!",
        "/static/banners/dino_promo.png",
        "/static/games/dino/index.html",
        "T-Rex Cyber Run",
        "🦖",
        "slide-speedway",
        1,
    ),
    (
        "SPACE INVADERS",
        "👾 CLASSIC",
        "● SCI-FI",
        "Defend your fleet from alien armadas with retro plasma cannons!",
        "/static/banners/space_promo.png",
        "/static/games/space_invaders/index.html",
        "Galaxy Defender 3D",
        "👾",
        "slide-invaders",
        2,
    ),
    (
        "RETRO TETRIS",
        "🧩 BRAIN PUZZLE",
        "● RANKED",
        "Rotate falling tetromino blocks to clear lines & shatter high scores!",
        "/static/banners/tetris_promo.png",
        "/static/games/tetris/index.html",
        "Retro Tetris",
        "🧩",
        "slide-tetris",
        3,
    ),
]


class PostgresCursorWrapper:
    _RETURNING_ID_TABLES_RE = re.compile(
        r"^\s*INSERT\s+INTO\s+(?:custom_games|pending_deposits|match_history|star_payments|promo_banners|promo_ads|subscribe_tasks|tournaments)\b",
        re.IGNORECASE,
    )

    def __init__(self, raw_cursor: Any) -> None:
        self.cursor = raw_cursor
        self.lastrowid: int | None = None

    @property
    def rowcount(self) -> int:
        return int(getattr(self.cursor, "rowcount", 0) or 0)

    def execute(self, sql: str, params: tuple = ()) -> PostgresCursorWrapper:
        adapted_sql = (sql.replace("%", "%%") if params else sql).replace("?", "%s")
        adapted_sql = re.sub(r'INSERT\s+OR\s+IGNORE\s+INTO\s+game_ratings', 'INSERT INTO game_ratings', adapted_sql, flags=re.I)
        if "ON CONFLICT" not in adapted_sql and "INSERT INTO game_ratings" in adapted_sql:
            adapted_sql += " ON CONFLICT (user_id, game_type) DO NOTHING"

        needs_returning = False
        upper = adapted_sql.strip().upper()
        if "RETURNING" not in upper and self._RETURNING_ID_TABLES_RE.search(adapted_sql):
            adapted_sql += " RETURNING id"
            needs_returning = True

        if params:
            self.cursor.execute(adapted_sql, params)
        else:
            self.cursor.execute(adapted_sql)
        if needs_returning:
            row = self.cursor.fetchone()
            if row is not None:
                self.lastrowid = row[0] if isinstance(row, (tuple, list)) else row["id"]
        return self

    def fetchone(self) -> Any:
        return self.cursor.fetchone()

    def fetchall(self) -> list[Any]:
        return self.cursor.fetchall()


class PostgresConnectionWrapper:
    def __init__(self, raw_conn: Any, pool: Any = None) -> None:
        self.conn = raw_conn
        self._pool = pool

    def __enter__(self) -> PostgresConnectionWrapper:
        return self

    def __exit__(self, exc_type: Any, exc_val: Any, exc_tb: Any) -> None:
        should_close = bool(getattr(self.conn, "closed", 0))
        try:
            if exc_type is None:
                self.conn.commit()
            else:
                self.conn.rollback()
                mod = getattr(exc_type, "__module__", "")
                if "psycopg2" in mod and exc_type.__name__ in ("OperationalError", "InterfaceError", "DatabaseError"):
                    should_close = True
        except Exception:
            should_close = True
        finally:
            if self._pool is not None:
                try:
                    self._pool.putconn(self.conn, close=should_close)
                except Exception:
                    try:
                        self.conn.close()
                    except Exception:
                        pass
            else:
                try:
                    self.conn.close()
                except Exception:
                    pass

    def execute(self, sql: str, params: tuple = ()) -> PostgresCursorWrapper:
        cur = self.conn.cursor()
        wrapper = PostgresCursorWrapper(cur)
        return wrapper.execute(sql, params)

    def executescript(self, script: str) -> None:
        cur = self.conn.cursor()
        cur.execute(script)

    def commit(self) -> None:
        self.conn.commit()

    def close(self) -> None:
        if self._pool is not None:
            try:
                self._pool.putconn(self.conn, close=bool(getattr(self.conn, "closed", 0)))
                return
            except Exception:
                pass
        try:
            self.conn.close()
        except Exception:
            pass


def _parse_postgres_kwargs(url: str) -> dict[str, Any]:
    clean_url = (url or "").strip()
    if not clean_url.startswith(("postgres://", "postgresql://")):
        return {"dsn": clean_url}

    _, rest = clean_url.split("://", 1)
    sslmode = "require"
    if "?" in rest:
        rest, query_str = rest.split("?", 1)
        params = urllib.parse.parse_qs(query_str)
        if "sslmode" in params and params["sslmode"]:
            sslmode = params["sslmode"][0]

    if "@" not in rest:
        return {"dsn": clean_url}

    auth_part, host_db_part = rest.rsplit("@", 1)
    if ":" in auth_part:
        user, password = auth_part.split(":", 1)
    else:
        user, password = auth_part, ""

    if "/" in host_db_part:
        host_part, dbname = host_db_part.split("/", 1)
    else:
        host_part, dbname = host_db_part, "postgres"

    if ":" in host_part:
        host, port = host_part.split(":", 1)
    else:
        host, port = host_part, "5432"

    try:
        raw_user = urllib.parse.unquote(user)
    except Exception:
        raw_user = user

    try:
        raw_password = urllib.parse.unquote(password)
    except Exception:
        raw_password = password

    return {
        "host": host,
        "port": int(port) if port.isdigit() else 5432,
        "user": raw_user,
        "password": raw_password,
        "dbname": (dbname or "postgres").strip() or "postgres",
        "sslmode": sslmode,
        "connect_timeout": 8,
        "keepalives": 1,
        "keepalives_idle": 30,
        "keepalives_interval": 10,
        "keepalives_count": 5,
    }


def _resolve_ipv4_addr(host: str, port: int) -> str | None:
    if not host:
        return None
    try:
        import socket

        infos = socket.getaddrinfo(host, port, socket.AF_INET, socket.SOCK_STREAM)
        if infos:
            return str(infos[0][4][0])
    except Exception:
        return None
    return None


class GameStorage:
    """Thread-safe storage supporting both SQLite and PostgreSQL (Supabase)."""

    def __init__(self, db_path: Path | str = DB_PATH) -> None:
        self.db_path = Path(db_path)
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        self._lock = threading.RLock()
        self._pg_pool: Any = None
        self._pg_ready: bool = False
        self._sqlite_ready: bool = False
        self._use_postgres = bool(DATABASE_URL)
        self._init_schema()

    @property
    def is_postgres(self) -> bool:
        return bool(self._use_postgres and DATABASE_URL)

    def _build_pg_pool(self) -> Any:
        from psycopg2.extras import RealDictCursor
        from psycopg2.pool import ThreadedConnectionPool

        kwargs = _parse_postgres_kwargs(DATABASE_URL)
        try:
            pool = ThreadedConnectionPool(1, 5, **kwargs, cursor_factory=RealDictCursor)
            # Probe 1 connection immediately so IPv6/network issues fail fast here
            c = pool.getconn()
            try:
                cur = c.cursor()
                cur.execute("SELECT 1")
                cur.close()
                c.commit()
            finally:
                pool.putconn(c)
            return pool
        except Exception as first_err:
            host = str(kwargs.get("host") or "")
            port = int(kwargs.get("port") or 5432)
            ipv4 = _resolve_ipv4_addr(host, port)
            if ipv4 and "hostaddr" not in kwargs:
                try:
                    v4_kwargs = {**kwargs, "hostaddr": ipv4}
                    pool = ThreadedConnectionPool(1, 5, **v4_kwargs, cursor_factory=RealDictCursor)
                    c = pool.getconn()
                    try:
                        cur = c.cursor()
                        cur.execute("SELECT 1")
                        cur.close()
                        c.commit()
                    finally:
                        pool.putconn(c)
                    return pool
                except Exception:
                    pass
            raise first_err

    def _reset_pg_pool(self) -> None:
        if self._pg_pool is not None:
            try:
                self._pg_pool.closeall()
            except Exception:
                pass
            self._pg_pool = None

    def _acquire_pg_connection(self) -> PostgresConnectionWrapper:
        last_err: Exception | None = None
        for attempt in range(3):
            try:
                if self._pg_pool is None:
                    self._pg_pool = self._build_pg_pool()
                raw = self._pg_pool.getconn()
                if getattr(raw, "closed", 0):
                    try:
                        self._pg_pool.putconn(raw, close=True)
                    except Exception:
                        pass
                    raw = self._pg_pool.getconn()
                cur = raw.cursor()
                cur.execute("SELECT 1")
                cur.close()
                raw.rollback()
                return PostgresConnectionWrapper(raw, pool=self._pg_pool)
            except Exception as exc:
                last_err = exc
                self._reset_pg_pool()
                if attempt < 2:
                    time.sleep(0.18 * (attempt + 1))
        assert last_err is not None
        raise last_err

    def _connect(self) -> Any:
        if self.is_postgres:
            try:
                return self._acquire_pg_connection()
            except Exception as e:
                if self._pg_ready:
                    logger.error("PostgreSQL runtime reconnect failed (%s).", e)
                    raise
                logger.warning(
                    "PostgreSQL connection to Supabase failed at startup (%s). Falling back to SQLite local storage.",
                    e,
                )
                self._use_postgres = False

        if not self._sqlite_ready:
            self._init_sqlite_schema()
        conn = sqlite3.connect(self.db_path, check_same_thread=False, timeout=10.0)
        conn.row_factory = sqlite3.Row
        return conn

    def _init_schema(self) -> None:
        with self._lock:
            if self.is_postgres:
                try:
                    with self._connect() as conn:
                        if not self.is_postgres:
                            raise RuntimeError("PostgreSQL connection downgraded to SQLite")
                        conn.executescript(
                            """
                            CREATE TABLE IF NOT EXISTS players (
                                user_id TEXT PRIMARY KEY,
                                username TEXT NOT NULL DEFAULT '',
                                display_name TEXT NOT NULL DEFAULT 'Player',
                                player_num INTEGER,
                                public_id TEXT NOT NULL DEFAULT '',
                                elo REAL NOT NULL DEFAULT 1200.0,
                                xp INTEGER NOT NULL DEFAULT 0,
                                coins INTEGER NOT NULL DEFAULT 1000,
                                stars_spent INTEGER NOT NULL DEFAULT 0,
                                is_premier INTEGER NOT NULL DEFAULT 0,
                                wins INTEGER NOT NULL DEFAULT 0,
                                losses INTEGER NOT NULL DEFAULT 0,
                                draws INTEGER NOT NULL DEFAULT 0,
                                updated_at REAL NOT NULL
                            );

                            CREATE TABLE IF NOT EXISTS game_ratings (
                                user_id TEXT NOT NULL,
                                game_type TEXT NOT NULL,
                                elo REAL NOT NULL DEFAULT 1200.0,
                                wins INTEGER NOT NULL DEFAULT 0,
                                losses INTEGER NOT NULL DEFAULT 0,
                                draws INTEGER NOT NULL DEFAULT 0,
                                updated_at REAL NOT NULL,
                                PRIMARY KEY (user_id, game_type)
                            );

                            CREATE TABLE IF NOT EXISTS match_history (
                                id SERIAL PRIMARY KEY,
                                match_id TEXT NOT NULL,
                                game_type TEXT NOT NULL,
                                mode TEXT NOT NULL,
                                player1_id TEXT NOT NULL,
                                player1_name TEXT NOT NULL,
                                player2_id TEXT NOT NULL,
                                player2_name TEXT NOT NULL,
                                winner_id TEXT,
                                reason TEXT NOT NULL DEFAULT '',
                                p1_elo_delta REAL NOT NULL DEFAULT 0.0,
                                p2_elo_delta REAL NOT NULL DEFAULT 0.0,
                                created_at REAL NOT NULL
                            );

                            CREATE TABLE IF NOT EXISTS matches (
                                match_id TEXT PRIMARY KEY,
                                game_type TEXT NOT NULL,
                                mode TEXT NOT NULL,
                                status TEXT NOT NULL,
                                state_json TEXT NOT NULL,
                                winner_id TEXT,
                                result_recorded INTEGER NOT NULL DEFAULT 0,
                                created_at REAL NOT NULL,
                                updated_at REAL NOT NULL
                            );

                            CREATE TABLE IF NOT EXISTS custom_games (
                                id SERIAL PRIMARY KEY,
                                title TEXT NOT NULL,
                                url TEXT NOT NULL,
                                icon TEXT NOT NULL DEFAULT '🎮',
                                description TEXT NOT NULL DEFAULT '',
                                image_url TEXT NOT NULL DEFAULT '',
                                is_active INTEGER NOT NULL DEFAULT 1,
                                created_at REAL NOT NULL
                            );

                            CREATE TABLE IF NOT EXISTS star_payments (
                                id SERIAL PRIMARY KEY,
                                user_id TEXT NOT NULL,
                                charge_id TEXT NOT NULL,
                                stars_amount INTEGER NOT NULL,
                                coins_credited INTEGER NOT NULL,
                                pack_id TEXT NOT NULL DEFAULT '',
                                created_at REAL NOT NULL
                            );

                            CREATE TABLE IF NOT EXISTS app_settings (
                                key TEXT PRIMARY KEY,
                                value TEXT NOT NULL,
                                updated_at REAL NOT NULL
                            );

                            CREATE TABLE IF NOT EXISTS pending_deposits (
                                id SERIAL PRIMARY KEY,
                                user_id TEXT NOT NULL,
                                username TEXT NOT NULL DEFAULT '',
                                method TEXT NOT NULL DEFAULT 'upi',
                                pack_id TEXT NOT NULL,
                                amount REAL NOT NULL,
                                currency TEXT NOT NULL DEFAULT 'INR',
                                coins_to_credit INTEGER NOT NULL,
                                utr_ref TEXT NOT NULL,
                                status TEXT NOT NULL DEFAULT 'pending',
                                admin_id TEXT NOT NULL DEFAULT '',
                                created_at REAL NOT NULL,
                                updated_at REAL NOT NULL
                            );

                            CREATE TABLE IF NOT EXISTS promo_banners (
                                id SERIAL PRIMARY KEY,
                                title TEXT NOT NULL,
                                badge TEXT NOT NULL DEFAULT '',
                                badge2 TEXT NOT NULL DEFAULT '',
                                description TEXT NOT NULL DEFAULT '',
                                image_url TEXT NOT NULL DEFAULT '',
                                game_url TEXT NOT NULL DEFAULT '',
                                game_title TEXT NOT NULL DEFAULT '',
                                game_icon TEXT NOT NULL DEFAULT '🎮',
                                bg_theme TEXT NOT NULL DEFAULT 'slide-aviator',
                                order_idx INTEGER NOT NULL DEFAULT 0,
                                is_active INTEGER NOT NULL DEFAULT 1,
                                created_at REAL NOT NULL
                            );

                            CREATE TABLE IF NOT EXISTS promo_ads (
                                id SERIAL PRIMARY KEY,
                                title TEXT NOT NULL,
                                description TEXT NOT NULL DEFAULT '',
                                ad_type TEXT NOT NULL DEFAULT 'banner_inline',
                                media_url TEXT NOT NULL DEFAULT '',
                                target_url TEXT NOT NULL DEFAULT '',
                                cta_label TEXT NOT NULL DEFAULT 'Learn More',
                                skip_seconds INTEGER NOT NULL DEFAULT 30,
                                reward_coins INTEGER NOT NULL DEFAULT 100,
                                is_active INTEGER NOT NULL DEFAULT 1,
                                created_at REAL NOT NULL
                            );

                            CREATE TABLE IF NOT EXISTS subscribe_tasks (
                                id SERIAL PRIMARY KEY,
                                title TEXT NOT NULL,
                                chat_id TEXT NOT NULL,
                                invite_url TEXT NOT NULL,
                                kind TEXT NOT NULL DEFAULT 'channel',
                                reward_coins INTEGER NOT NULL DEFAULT 200,
                                is_required INTEGER NOT NULL DEFAULT 1,
                                is_active INTEGER NOT NULL DEFAULT 1,
                                created_at REAL NOT NULL
                            );

                            CREATE TABLE IF NOT EXISTS user_task_claims (
                                user_id TEXT NOT NULL,
                                task_id INTEGER NOT NULL,
                                claimed_at REAL NOT NULL,
                                PRIMARY KEY (user_id, task_id)
                            );
                            CREATE TABLE IF NOT EXISTS tournaments (
                                id SERIAL PRIMARY KEY,
                                title TEXT NOT NULL,
                                game_key TEXT NOT NULL,
                                game_title TEXT NOT NULL DEFAULT '',
                                icon TEXT NOT NULL DEFAULT '🏆',
                                badge TEXT NOT NULL DEFAULT 'LIVE',
                                entry_fee INTEGER NOT NULL DEFAULT 0,
                                reward_1st INTEGER NOT NULL DEFAULT 1000,
                                reward_2nd INTEGER NOT NULL DEFAULT 500,
                                reward_3rd INTEGER NOT NULL DEFAULT 250,
                                description TEXT NOT NULL DEFAULT '',
                                ends_at REAL NOT NULL DEFAULT 0,
                                active INTEGER NOT NULL DEFAULT 1,
                                created_at REAL NOT NULL
                            );
                            CREATE TABLE IF NOT EXISTS tournament_entries (
                                tournament_id INTEGER NOT NULL,
                                user_id TEXT NOT NULL,
                                display_name TEXT NOT NULL DEFAULT 'Player',
                                best_score INTEGER NOT NULL DEFAULT 0,
                                joined_at REAL NOT NULL,
                                updated_at REAL NOT NULL,
                                PRIMARY KEY (tournament_id, user_id)
                            );
                            CREATE TABLE IF NOT EXISTS uploaded_media (
                                filename TEXT PRIMARY KEY,
                                content_type TEXT NOT NULL DEFAULT 'application/octet-stream',
                                data_b64 TEXT NOT NULL,
                                size_bytes INTEGER NOT NULL DEFAULT 0,
                                created_at REAL NOT NULL
                            );
                            """
                        )
                        conn.execute("ALTER TABLE players ADD COLUMN IF NOT EXISTS xp INTEGER NOT NULL DEFAULT 0")
                        conn.execute("ALTER TABLE players ADD COLUMN IF NOT EXISTS coins INTEGER NOT NULL DEFAULT 1000")
                        conn.execute("ALTER TABLE players ADD COLUMN IF NOT EXISTS stars_spent INTEGER NOT NULL DEFAULT 0")
                        conn.execute("ALTER TABLE players ADD COLUMN IF NOT EXISTS is_premier INTEGER NOT NULL DEFAULT 0")
                        conn.execute("ALTER TABLE players ADD COLUMN IF NOT EXISTS player_num INTEGER")
                        conn.execute("ALTER TABLE players ADD COLUMN IF NOT EXISTS public_id TEXT NOT NULL DEFAULT ''")
                        conn.execute("ALTER TABLE custom_games ADD COLUMN IF NOT EXISTS image_url TEXT NOT NULL DEFAULT ''")
                        conn.execute("CREATE SEQUENCE IF NOT EXISTS players_num_seq START 1")
                        self._backfill_player_public_ids(conn)
                        conn.execute("SELECT setval('players_num_seq', COALESCE((SELECT MAX(player_num) FROM players), 0) + 1, false)")
                        conn.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_players_public_id_uniq ON players(public_id) WHERE public_id != ''")
                        conn.execute("CREATE INDEX IF NOT EXISTS idx_players_player_num ON players(player_num)")

                        count = conn.execute("SELECT COUNT(*) AS c FROM custom_games").fetchone()["c"]
                        if count == 0:
                            self._seed_default_custom_games(conn)
                        else:
                            self._sync_games(conn)

                        pb_count = conn.execute("SELECT COUNT(*) AS c FROM promo_banners").fetchone()["c"]
                        if pb_count == 0:
                            self._seed_default_promo_banners(conn)

                        t_count = conn.execute("SELECT COUNT(*) AS c FROM tournaments").fetchone()["c"]
                        if t_count == 0:
                            self._seed_default_tournaments(conn)
                        conn.commit()
                        self._pg_ready = True
                        return
                except Exception as e:
                    logger.warning("Failed to initialize PostgreSQL schema (%s). Falling back to SQLite.", e)
                    self._reset_pg_pool()
                    self._use_postgres = False

            self._init_sqlite_schema()

    def _init_sqlite_schema(self) -> None:
        with self._lock:
            if self._sqlite_ready:
                return
            conn = sqlite3.connect(self.db_path, check_same_thread=False, timeout=10.0)
            conn.row_factory = sqlite3.Row
            try:
                conn.executescript(
                    """
                    PRAGMA journal_mode=WAL;
                    PRAGMA busy_timeout=5000;

                    CREATE TABLE IF NOT EXISTS players (
                        user_id TEXT PRIMARY KEY,
                        username TEXT NOT NULL DEFAULT '',
                        display_name TEXT NOT NULL DEFAULT 'Player',
                        elo REAL NOT NULL DEFAULT 1200.0,
                        xp INTEGER NOT NULL DEFAULT 0,
                        wins INTEGER NOT NULL DEFAULT 0,
                        losses INTEGER NOT NULL DEFAULT 0,
                        draws INTEGER NOT NULL DEFAULT 0,
                        updated_at REAL NOT NULL
                    );

                CREATE TABLE IF NOT EXISTS game_ratings (
                    user_id TEXT NOT NULL,
                    game_type TEXT NOT NULL,
                    elo REAL NOT NULL DEFAULT 1200.0,
                    wins INTEGER NOT NULL DEFAULT 0,
                    losses INTEGER NOT NULL DEFAULT 0,
                    draws INTEGER NOT NULL DEFAULT 0,
                    updated_at REAL NOT NULL,
                    PRIMARY KEY (user_id, game_type)
                );

                CREATE TABLE IF NOT EXISTS match_history (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    match_id TEXT NOT NULL,
                    game_type TEXT NOT NULL,
                    mode TEXT NOT NULL,
                    player1_id TEXT NOT NULL,
                    player1_name TEXT NOT NULL,
                    player2_id TEXT NOT NULL,
                    player2_name TEXT NOT NULL,
                    winner_id TEXT,
                    reason TEXT NOT NULL DEFAULT '',
                    p1_elo_delta REAL NOT NULL DEFAULT 0.0,
                    p2_elo_delta REAL NOT NULL DEFAULT 0.0,
                    created_at REAL NOT NULL
                );

                CREATE TABLE IF NOT EXISTS matches (
                    match_id TEXT PRIMARY KEY,
                    game_type TEXT NOT NULL,
                    mode TEXT NOT NULL,
                    status TEXT NOT NULL,
                    state_json TEXT NOT NULL,
                    winner_id TEXT,
                    result_recorded INTEGER NOT NULL DEFAULT 0,
                    created_at REAL NOT NULL,
                    updated_at REAL NOT NULL
                );

                CREATE TABLE IF NOT EXISTS custom_games (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    url TEXT NOT NULL,
                    icon TEXT NOT NULL DEFAULT '🎮',
                    description TEXT NOT NULL DEFAULT '',
                    is_active INTEGER NOT NULL DEFAULT 1,
                    created_at REAL NOT NULL
                );

                CREATE TABLE IF NOT EXISTS star_payments (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT NOT NULL,
                    charge_id TEXT NOT NULL,
                    stars_amount INTEGER NOT NULL,
                    coins_credited INTEGER NOT NULL,
                    pack_id TEXT NOT NULL DEFAULT '',
                    created_at REAL NOT NULL
                );

                CREATE TABLE IF NOT EXISTS app_settings (
                    key TEXT PRIMARY KEY,
                    value TEXT NOT NULL,
                    updated_at REAL NOT NULL
                );

                CREATE TABLE IF NOT EXISTS pending_deposits (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT NOT NULL,
                    username TEXT NOT NULL DEFAULT '',
                    method TEXT NOT NULL DEFAULT 'upi',
                    pack_id TEXT NOT NULL,
                    amount REAL NOT NULL,
                    currency TEXT NOT NULL DEFAULT 'INR',
                    coins_to_credit INTEGER NOT NULL,
                    utr_ref TEXT NOT NULL,
                    status TEXT NOT NULL DEFAULT 'pending',
                    admin_id TEXT NOT NULL DEFAULT '',
                    created_at REAL NOT NULL,
                    updated_at REAL NOT NULL
                );

                CREATE TABLE IF NOT EXISTS promo_banners (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    badge TEXT NOT NULL DEFAULT '',
                    badge2 TEXT NOT NULL DEFAULT '',
                    description TEXT NOT NULL DEFAULT '',
                    image_url TEXT NOT NULL DEFAULT '',
                    game_url TEXT NOT NULL DEFAULT '',
                    game_title TEXT NOT NULL DEFAULT '',
                    game_icon TEXT NOT NULL DEFAULT '🎮',
                    bg_theme TEXT NOT NULL DEFAULT 'slide-aviator',
                    order_idx INTEGER NOT NULL DEFAULT 0,
                    is_active INTEGER NOT NULL DEFAULT 1,
                    created_at REAL NOT NULL
                );

                CREATE TABLE IF NOT EXISTS promo_ads (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    description TEXT NOT NULL DEFAULT '',
                    ad_type TEXT NOT NULL DEFAULT 'banner_inline',
                    media_url TEXT NOT NULL DEFAULT '',
                    target_url TEXT NOT NULL DEFAULT '',
                    cta_label TEXT NOT NULL DEFAULT 'Learn More',
                    skip_seconds INTEGER NOT NULL DEFAULT 30,
                    reward_coins INTEGER NOT NULL DEFAULT 100,
                    is_active INTEGER NOT NULL DEFAULT 1,
                    created_at REAL NOT NULL
                );

                CREATE TABLE IF NOT EXISTS subscribe_tasks (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    chat_id TEXT NOT NULL,
                    invite_url TEXT NOT NULL,
                    kind TEXT NOT NULL DEFAULT 'channel',
                    reward_coins INTEGER NOT NULL DEFAULT 200,
                    is_required INTEGER NOT NULL DEFAULT 1,
                    is_active INTEGER NOT NULL DEFAULT 1,
                    created_at REAL NOT NULL
                );

                CREATE TABLE IF NOT EXISTS user_task_claims (
                    user_id TEXT NOT NULL,
                    task_id INTEGER NOT NULL,
                    claimed_at REAL NOT NULL,
                    PRIMARY KEY (user_id, task_id)
                );
                CREATE TABLE IF NOT EXISTS tournaments (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    game_key TEXT NOT NULL,
                    game_title TEXT NOT NULL DEFAULT '',
                    icon TEXT NOT NULL DEFAULT '🏆',
                    badge TEXT NOT NULL DEFAULT 'LIVE',
                    entry_fee INTEGER NOT NULL DEFAULT 0,
                    reward_1st INTEGER NOT NULL DEFAULT 1000,
                    reward_2nd INTEGER NOT NULL DEFAULT 500,
                    reward_3rd INTEGER NOT NULL DEFAULT 250,
                    description TEXT NOT NULL DEFAULT '',
                    ends_at REAL NOT NULL DEFAULT 0,
                    active INTEGER NOT NULL DEFAULT 1,
                    created_at REAL NOT NULL
                );
                CREATE TABLE IF NOT EXISTS tournament_entries (
                    tournament_id INTEGER NOT NULL,
                    user_id TEXT NOT NULL,
                    display_name TEXT NOT NULL DEFAULT 'Player',
                    best_score INTEGER NOT NULL DEFAULT 0,
                    joined_at REAL NOT NULL,
                    updated_at REAL NOT NULL,
                    PRIMARY KEY (tournament_id, user_id)
                );
                CREATE TABLE IF NOT EXISTS uploaded_media (
                    filename TEXT PRIMARY KEY,
                    content_type TEXT NOT NULL DEFAULT 'application/octet-stream',
                    data_b64 TEXT NOT NULL,
                    size_bytes INTEGER NOT NULL DEFAULT 0,
                    created_at REAL NOT NULL
                );
                    """
                )
                cols = {
                    r["name"] for r in conn.execute("PRAGMA table_info(players)").fetchall()
                }
                if "xp" not in cols:
                    conn.execute("ALTER TABLE players ADD COLUMN xp INTEGER NOT NULL DEFAULT 0")
                if "coins" not in cols:
                    conn.execute("ALTER TABLE players ADD COLUMN coins INTEGER NOT NULL DEFAULT 1000")
                if "stars_spent" not in cols:
                    conn.execute("ALTER TABLE players ADD COLUMN stars_spent INTEGER NOT NULL DEFAULT 0")
                if "is_premier" not in cols:
                    conn.execute("ALTER TABLE players ADD COLUMN is_premier INTEGER NOT NULL DEFAULT 0")
                if "player_num" not in cols:
                    conn.execute("ALTER TABLE players ADD COLUMN player_num INTEGER")
                if "public_id" not in cols:
                    conn.execute("ALTER TABLE players ADD COLUMN public_id TEXT NOT NULL DEFAULT ''")
                self._backfill_player_public_ids(conn)
                conn.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_players_public_id_uniq ON players(public_id) WHERE public_id != ''")
                conn.execute("CREATE INDEX IF NOT EXISTS idx_players_player_num ON players(player_num)")

                cg_cols = {
                    r["name"] for r in conn.execute("PRAGMA table_info(custom_games)").fetchall()
                }
                if "image_url" not in cg_cols:
                    conn.execute("ALTER TABLE custom_games ADD COLUMN image_url TEXT NOT NULL DEFAULT ''")

                count = conn.execute("SELECT COUNT(*) AS c FROM custom_games").fetchone()["c"]
                if count == 0:
                    self._seed_default_custom_games(conn)
                else:
                    self._sync_games(conn)

                pb_count = conn.execute("SELECT COUNT(*) AS c FROM promo_banners").fetchone()["c"]
                if pb_count == 0:
                    self._seed_default_promo_banners(conn)

                t_count = conn.execute("SELECT COUNT(*) AS c FROM tournaments").fetchone()["c"]
                if t_count == 0:
                    self._seed_default_tournaments(conn)

                conn.commit()
                self._sqlite_ready = True
            finally:
                conn.close()

    def _sync_games(self, conn: sqlite3.Connection) -> None:
        now = time.time()
        for entry in DEFAULT_HTML5_GAMES:
            title, url, icon, desc = entry[0], entry[1], entry[2], entry[3]
            img = entry[4] if len(entry) > 4 else ""
            row = conn.execute("SELECT id, image_url FROM custom_games WHERE title = ? OR url = ?", (title, url)).fetchone()
            if row:
                saved = row["image_url"] if (row["image_url"] and row["image_url"].strip()) else ""
                # Strictly preserve user-edited logos (whether base64 data URI, upload, or custom URL)
                current_img = saved if saved else img
                conn.execute(
                    "UPDATE custom_games SET url = ?, icon = ?, description = ?, image_url = ? WHERE id = ?",
                    (url, icon, desc, current_img, row["id"]),
                )
            else:
                conn.execute(
                    "INSERT INTO custom_games (title, url, icon, description, image_url, is_active, created_at) VALUES (?, ?, ?, ?, ?, 1, ?)",
                    (title, url, icon, desc, img, now),
                )
        removed = [
            "cookie_clicker", "minesweeper", "hextris", "asteroids", "flappy",
            "helixjump2", "canvaspool", "cardgames.io", "funhtml5games", "fruitninjafree", "monkeytype", "playtictactoe", "playsnake", "orteil.dashnet"
        ]
        for b in removed:
            conn.execute("DELETE FROM custom_games WHERE url LIKE ?", (f"%{b}%",))
        try:
            conn.execute("UPDATE custom_games SET title = 'T-Rex Cyber Run' WHERE url LIKE ?", ("%/dino/%",))
            conn.execute("UPDATE custom_games SET title = 'Galaxy Defender 3D', icon = '🚀' WHERE url LIKE ?", ("%/space_invaders/%",))
            conn.execute("UPDATE custom_games SET title = 'Neon Snake 3D' WHERE url LIKE ?", ("%/snake/%",))
            conn.execute("DELETE FROM custom_games WHERE id NOT IN (SELECT MIN(id) FROM custom_games GROUP BY url)")
        except Exception:
            pass

    def _seed_default_custom_games(self, conn: sqlite3.Connection) -> None:
        now = time.time()
        for entry in DEFAULT_HTML5_GAMES:
            title, url, icon, desc = entry[0], entry[1], entry[2], entry[3]
            img = entry[4] if len(entry) > 4 else ""
            conn.execute(
                """
                INSERT INTO custom_games (title, url, icon, description, image_url, is_active, created_at)
                VALUES (?, ?, ?, ?, ?, 1, ?)
                """,
                (title, url, icon, desc, img, now),
            )

    def _seed_default_promo_banners(self, conn: sqlite3.Connection) -> None:
        now = time.time()
        for b in DEFAULT_PROMO_BANNERS:
            conn.execute(
                """
                INSERT INTO promo_banners (title, badge, badge2, description, image_url, game_url, game_title, game_icon, bg_theme, order_idx, is_active, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
                """,
                (b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7], b[8], b[9], now),
            )

    def _next_player_num(self, conn: Any) -> int:
        if isinstance(conn, PostgresConnectionWrapper):
            row = conn.execute("SELECT nextval('players_num_seq') AS n").fetchone()
            return int(row["n"])
        row = conn.execute("SELECT COALESCE(MAX(player_num), 0) AS m FROM players").fetchone()
        return int(row["m"] or 0) + 1

    def _backfill_player_public_ids(self, conn: Any) -> None:
        missing = conn.execute(
            """
            SELECT user_id, player_num FROM players
            WHERE public_id IS NULL OR public_id = '' OR player_num IS NULL
            ORDER BY (CASE WHEN user_id NOT LIKE ? THEN 0 ELSE 1 END), updated_at ASC, user_id ASC
            """,
            ("ai_%",),
        ).fetchall()
        if not missing:
            return
        max_row = conn.execute("SELECT COALESCE(MAX(player_num), 0) AS m FROM players").fetchone()
        next_num = int(max_row["m"] or 0)
        for r in missing:
            uid = str(r["user_id"])
            if r["player_num"] is not None:
                seq = int(r["player_num"])
            else:
                next_num += 1
                seq = next_num
            pub = format_public_player_id(uid, seq)
            conn.execute(
                "UPDATE players SET player_num = ?, public_id = ? WHERE user_id = ?",
                (seq, pub, uid),
            )

    def _ensure_player_public_id(self, conn: Any, uid: str) -> tuple[int, str]:
        row = conn.execute(
            "SELECT player_num, public_id FROM players WHERE user_id = ?",
            (uid,),
        ).fetchone()
        if row and row["public_id"] and row["player_num"] is not None:
            return int(row["player_num"]), str(row["public_id"])
        seq = int(row["player_num"]) if (row and row["player_num"] is not None) else self._next_player_num(conn)
        pub = format_public_player_id(uid, seq)
        conn.execute(
            """
            UPDATE players
            SET player_num = ?, public_id = ?
            WHERE user_id = ? AND (public_id IS NULL OR public_id = '' OR player_num IS NULL)
            """,
            (seq, pub, uid),
        )
        return seq, pub

    def _enrich_player(self, conn: Any, row: Any) -> dict[str, Any]:
        data = dict(row)
        uid = str(data["user_id"])
        if not data.get("public_id") or data.get("player_num") is None:
            seq, pub = self._ensure_player_public_id(conn, uid)
            data["player_num"] = seq
            data["public_id"] = pub
            conn.commit()
        lvl, xp_in, xp_need = compute_level(int(data.get("xp", 0)))
        data["level"] = lvl
        data["xp_progress"] = xp_in
        data["xp_next"] = xp_need
        data["tier"] = get_rank_tier(float(data["elo"]))
        data["coins"] = int(data.get("coins", 1000) if data.get("coins") is not None else 1000)
        data["stars_spent"] = int(data.get("stars_spent", 0) if data.get("stars_spent") is not None else 0)
        data["is_premier"] = bool(data.get("is_premier", 0))
        data["public_id"] = str(data.get("public_id") or "")
        data["player_num"] = int(data["player_num"]) if data.get("player_num") is not None else None
        ratings = conn.execute(
            "SELECT game_type, elo, wins, losses, draws FROM game_ratings WHERE user_id = ?",
            (data["user_id"],),
        ).fetchall()
        data["game_ratings"] = {
            r["game_type"]: {
                **dict(r),
                "tier": get_rank_tier(float(r["elo"])),
            }
            for r in ratings
        }
        return data

    def upsert_player(
        self,
        user_id: int | str,
        display_name: str,
        username: str = "",
    ) -> dict[str, Any]:
        uid = str(user_id)
        now = time.time()
        clean_name = (display_name or "Player").strip()[:48] or "Player"
        clean_user = (username or "").strip().lstrip("@")[:48]
        with self._lock, self._connect() as conn:
            existing = conn.execute(
                "SELECT player_num, public_id FROM players WHERE user_id = ?",
                (uid,),
            ).fetchone()
            if existing:
                conn.execute(
                    """
                    UPDATE players
                    SET username = CASE WHEN ? != '' THEN ? ELSE username END,
                        display_name = ?,
                        updated_at = ?
                    WHERE user_id = ?
                    """,
                    (clean_user, clean_user, clean_name, now, uid),
                )
                if not existing["public_id"] or existing["player_num"] is None:
                    self._ensure_player_public_id(conn, uid)
            else:
                seq = self._next_player_num(conn)
                pub = format_public_player_id(uid, seq)
                conn.execute(
                    """
                    INSERT INTO players (user_id, username, display_name, player_num, public_id, updated_at)
                    VALUES (?, ?, ?, ?, ?, ?)
                    ON CONFLICT(user_id) DO UPDATE SET
                        username = CASE WHEN excluded.username != '' THEN excluded.username ELSE players.username END,
                        display_name = excluded.display_name,
                        player_num = COALESCE(players.player_num, excluded.player_num),
                        public_id = CASE WHEN COALESCE(players.public_id, '') != '' THEN players.public_id ELSE excluded.public_id END,
                        updated_at = excluded.updated_at
                    """,
                    (uid, clean_user, clean_name, seq, pub, now),
                )
            conn.commit()
            row = conn.execute(
                "SELECT * FROM players WHERE user_id = ?", (uid,)
            ).fetchone()
            return self._enrich_player(conn, row)

    def get_player(self, user_id: int | str) -> dict[str, Any] | None:
        with self._lock, self._connect() as conn:
            row = conn.execute(
                "SELECT * FROM players WHERE user_id = ?", (str(user_id),)
            ).fetchone()
            return self._enrich_player(conn, row) if row else None

    def find_player(self, identifier: int | str) -> dict[str, Any] | None:
        raw = str(identifier or "").strip()
        if not raw:
            return None
        clean = raw.lstrip("#@").strip()
        upper_compact = re.sub(r"[^A-Z0-9]", "", clean.upper())
        with self._lock, self._connect() as conn:
            row = conn.execute("SELECT * FROM players WHERE user_id = ?", (raw,)).fetchone()
            if not row and clean != raw:
                row = conn.execute("SELECT * FROM players WHERE user_id = ?", (clean,)).fetchone()
            if not row:
                row = conn.execute(
                    "SELECT * FROM players WHERE UPPER(public_id) = ? OR REPLACE(UPPER(public_id), '-', '') = ?",
                    (clean.upper(), upper_compact),
                ).fetchone()
            if not row and clean.isdigit():
                row = conn.execute(
                    "SELECT * FROM players WHERE player_num = ?",
                    (int(clean),),
                ).fetchone()
            if not row:
                row = conn.execute(
                    "SELECT * FROM players WHERE LOWER(username) = ? AND username != ''",
                    (clean.lower(),),
                ).fetchone()
            return self._enrich_player(conn, row) if row else None

    def search_players(self, query: str = "", limit: int = 30) -> list[dict[str, Any]]:
        raw = (query or "").strip()
        clean = raw.lstrip("#@").strip()
        max_rows = max(1, min(int(limit), 100))
        with self._lock, self._connect() as conn:
            if not clean:
                rows = conn.execute(
                    """
                    SELECT user_id, username, display_name, player_num, public_id,
                           elo, xp, coins, is_premier, wins, losses, draws, updated_at
                    FROM players
                    WHERE user_id NOT LIKE ?
                    ORDER BY updated_at DESC, elo DESC
                    LIMIT ?
                    """,
                    ("ai_%", max_rows),
                ).fetchall()
            else:
                like_lower = f"%{clean.lower()}%"
                like_upper = f"%{clean.upper()}%"
                compact = re.sub(r"[^A-Z0-9]", "", clean.upper())
                like_compact = f"%{compact}%" if compact else like_upper
                seq_num = int(clean) if clean.isdigit() else -1
                rows = conn.execute(
                    """
                    SELECT user_id, username, display_name, player_num, public_id,
                           elo, xp, coins, is_premier, wins, losses, draws, updated_at
                    FROM players
                    WHERE user_id NOT LIKE ?
                      AND (
                          UPPER(COALESCE(public_id, '')) LIKE ?
                          OR REPLACE(UPPER(COALESCE(public_id, '')), '-', '') LIKE ?
                          OR LOWER(user_id) LIKE ?
                          OR LOWER(COALESCE(username, '')) LIKE ?
                          OR LOWER(COALESCE(display_name, '')) LIKE ?
                          OR COALESCE(player_num, -2) = ?
                      )
                    ORDER BY (CASE WHEN UPPER(COALESCE(public_id, '')) = ? OR user_id = ? THEN 0 ELSE 1 END),
                             elo DESC,
                             updated_at DESC
                    LIMIT ?
                    """,
                    (
                        "ai_%",
                        like_upper,
                        like_compact,
                        like_lower,
                        like_lower,
                        like_lower,
                        seq_num,
                        clean.upper(),
                        clean,
                        max_rows,
                    ),
                ).fetchall()

            results = []
            for r in rows:
                item = dict(r)
                if not item.get("public_id") or item.get("player_num") is None:
                    seq, pub = self._ensure_player_public_id(conn, str(item["user_id"]))
                    item["player_num"] = seq
                    item["public_id"] = pub
                    conn.commit()
                lvl, _, _ = compute_level(int(item.get("xp", 0)))
                item["level"] = lvl
                item["tier"] = get_rank_tier(float(item.get("elo", 1200.0)))
                item["coins"] = int(item.get("coins") if item.get("coins") is not None else 1000)
                item["is_premier"] = bool(item.get("is_premier", 0))
                results.append(item)
            return results

    def ensure_player(
        self,
        user_id: int | str,
        display_name: str = "Player",
        username: str = "",
    ) -> dict[str, Any]:
        return self.upsert_player(user_id, display_name or "Player", username)

    def add_player_coins(self, user_id: int | str, amount: int) -> int:
        uid = str(user_id)
        now = time.time()
        with self._lock, self._connect() as conn:
            conn.execute(
                """
                INSERT INTO players (user_id, updated_at, coins)
                VALUES (?, ?, ?)
                ON CONFLICT(user_id) DO UPDATE SET
                    coins = CASE WHEN COALESCE(players.coins, 0) + ? < 0 THEN 0 ELSE COALESCE(players.coins, 0) + ? END,
                    updated_at = ?
                """,
                (uid, now, max(0, 1000 + amount), amount, amount, now),
            )
            self._ensure_player_public_id(conn, uid)
            conn.commit()
            row = conn.execute("SELECT coins FROM players WHERE user_id = ?", (uid,)).fetchone()
            return int(row["coins"]) if row and row["coins"] is not None else 1000

    def get_player_coins(self, user_id: int | str) -> int:
        uid = str(user_id)
        with self._lock, self._connect() as conn:
            row = conn.execute("SELECT coins FROM players WHERE user_id = ?", (uid,)).fetchone()
            if row and row["coins"] is not None:
                return int(row["coins"])
            return 1000

    def record_star_payment(
        self,
        user_id: int | str,
        charge_id: str,
        stars_amount: int,
        coins_credited: int,
        pack_id: str = "",
    ) -> dict[str, Any]:
        uid = str(user_id)
        now = time.time()
        grants_premier = pack_id in ("pack_vip_premier", "pack_sticker_premium", "pack_1000")
        with self._lock, self._connect() as conn:
            conn.execute(
                """
                INSERT INTO star_payments (user_id, charge_id, stars_amount, coins_credited, pack_id, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (uid, charge_id, stars_amount, coins_credited, pack_id, now),
            )
            conn.execute(
                """
                UPDATE players
                SET coins = coins + ?,
                    stars_spent = stars_spent + ?,
                    is_premier = CASE WHEN ? = 1 THEN 1 ELSE is_premier END,
                    updated_at = ?
                WHERE user_id = ?
                """,
                (coins_credited, stars_amount, 1 if grants_premier else 0, now, uid),
            )
            conn.commit()
            row = conn.execute("SELECT coins, stars_spent, is_premier FROM players WHERE user_id = ?", (uid,)).fetchone()
            new_coins = int(row["coins"]) if row and row["coins"] is not None else coins_credited
            return {
                "user_id": uid,
                "charge_id": charge_id,
                "stars_amount": stars_amount,
                "coins_credited": coins_credited,
                "pack_id": pack_id,
                "new_coins": new_coins,
                "is_premier": bool(row["is_premier"]) if row else grants_premier,
                "created_at": now,
            }

    def set_player_premier(self, user_id: int | str, is_premier: bool = True) -> dict[str, Any]:
        uid = str(user_id).strip()
        now = time.time()
        val = 1 if is_premier else 0
        with self._lock, self._connect() as conn:
            conn.execute(
                """
                INSERT INTO players (user_id, display_name, is_premier, updated_at)
                VALUES (?, 'Player', ?, ?)
                ON CONFLICT(user_id) DO UPDATE SET
                    is_premier = excluded.is_premier,
                    updated_at = excluded.updated_at
                """,
                (uid, val, now),
            )
            self._ensure_player_public_id(conn, uid)
            conn.commit()
            row = conn.execute("SELECT * FROM players WHERE user_id = ?", (uid,)).fetchone()
            return self._enrich_player(conn, row)

    def get_setting(self, key: str, default: str = "") -> str:
        with self._lock, self._connect() as conn:
            row = conn.execute("SELECT value FROM app_settings WHERE key = ?", (key,)).fetchone()
            return str(row["value"]) if row else default

    def set_setting(self, key: str, value: str) -> None:
        now = time.time()
        with self._lock, self._connect() as conn:
            conn.execute(
                """
                INSERT INTO app_settings (key, value, updated_at)
                VALUES (?, ?, ?)
                ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
                """,
                (key, str(value), now),
            )
            conn.commit()

    def create_pending_deposit(
        self,
        user_id: int | str,
        username: str,
        method: str,
        pack_id: str,
        amount: float,
        currency: str,
        coins_to_credit: int,
        utr_ref: str,
    ) -> int:
        now = time.time()
        with self._lock, self._connect() as conn:
            cur = conn.execute(
                """
                INSERT INTO pending_deposits (
                    user_id, username, method, pack_id, amount, currency, coins_to_credit, utr_ref, status, created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)
                """,
                (str(user_id), username, method, pack_id, amount, currency, coins_to_credit, utr_ref.strip(), now, now),
            )
            conn.commit()
            return int(cur.lastrowid)

    def get_pending_deposit(self, deposit_id: int) -> dict[str, Any] | None:
        with self._lock, self._connect() as conn:
            row = conn.execute("SELECT * FROM pending_deposits WHERE id = ?", (deposit_id,)).fetchone()
            return dict(row) if row else None

    def list_pending_deposits(self, status: str = "pending", limit: int = 20) -> list[dict[str, Any]]:
        with self._lock, self._connect() as conn:
            rows = conn.execute(
                "SELECT * FROM pending_deposits WHERE status = ? ORDER BY id DESC LIMIT ?",
                (status, limit),
            ).fetchall()
            return [dict(r) for r in rows]

    def resolve_pending_deposit(self, deposit_id: int, status: str, admin_id: str = "") -> dict[str, Any] | None:
        now = time.time()
        with self._lock, self._connect() as conn:
            row = conn.execute("SELECT * FROM pending_deposits WHERE id = ?", (deposit_id,)).fetchone()
            if not row:
                return None
            dep = dict(row)
            if dep["status"] != "pending":
                return dep

            conn.execute(
                "UPDATE pending_deposits SET status = ?, admin_id = ?, updated_at = ? WHERE id = ?",
                (status, str(admin_id), now, deposit_id),
            )
            if status == "approved":
                conn.execute(
                    """
                    INSERT INTO players (user_id, updated_at, coins)
                    VALUES (?, ?, ?)
                    ON CONFLICT(user_id) DO UPDATE SET
                        coins = players.coins + ?,
                        updated_at = ?
                    """,
                    (dep["user_id"], now, 1000 + dep["coins_to_credit"], dep["coins_to_credit"], now),
                )
            conn.commit()
            updated_row = conn.execute("SELECT * FROM pending_deposits WHERE id = ?", (deposit_id,)).fetchone()
            return dict(updated_row) if updated_row else None

    def get_game_elo(self, user_id: int | str, game_type: str) -> float:
        with self._lock, self._connect() as conn:
            row = conn.execute(
                "SELECT elo FROM game_ratings WHERE user_id = ? AND game_type = ?",
                (str(user_id), game_type),
            ).fetchone()
            return float(row["elo"]) if row else 1200.0

    def get_game_wins(self, user_id: int | str, game_type: str) -> int:
        with self._lock, self._connect() as conn:
            row = conn.execute(
                "SELECT wins FROM game_ratings WHERE user_id = ? AND game_type = ?",
                (str(user_id), game_type),
            ).fetchone()
            if row:
                return int(row["wins"])
            p_row = conn.execute("SELECT wins FROM players WHERE user_id = ?", (str(user_id),)).fetchone()
            return int(p_row["wins"]) if p_row else 0

    def list_all_player_ids(self) -> list[str]:
        with self._lock, self._connect() as conn:
            rows = conn.execute("SELECT user_id FROM players").fetchall()
            return [str(r["user_id"]) for r in rows if str(r["user_id"]).isdigit()]

    def award_xp(self, user_id: int | str, amount: int) -> dict[str, Any] | None:
        uid = str(user_id)
        now = time.time()
        with self._lock, self._connect() as conn:
            conn.execute(
                "UPDATE players SET xp = xp + ?, updated_at = ? WHERE user_id = ?",
                (max(0, int(amount)), now, uid),
            )
            conn.commit()
            row = conn.execute("SELECT * FROM players WHERE user_id = ?", (uid,)).fetchone()
            return self._enrich_player(conn, row) if row else None

    def create_match(
        self,
        game_type: str,
        state: dict[str, Any],
        mode: str = "chat",
        status: str = "active",
        match_id: str | None = None,
    ) -> str:
        mid = match_id or secrets.token_hex(4)
        now = time.time()
        payload = json.dumps(state)
        with self._lock, self._connect() as conn:
            conn.execute(
                """
                INSERT INTO matches (match_id, game_type, mode, status, state_json, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (mid, game_type, mode, status, payload, now, now),
            )
            conn.commit()
        return mid

    def get_match(self, match_id: str) -> dict[str, Any] | None:
        with self._lock, self._connect() as conn:
            row = conn.execute(
                "SELECT * FROM matches WHERE match_id = ?", (match_id,)
            ).fetchone()
            if not row:
                return None
            record = dict(row)
            record["state"] = json.loads(record.pop("state_json"))
            return record

    def save_match(
        self,
        match_id: str,
        state: dict[str, Any],
        status: str | None = None,
        winner_id: int | str | None = None,
    ) -> None:
        now = time.time()
        payload = json.dumps(state)
        with self._lock, self._connect() as conn:
            if status is None:
                conn.execute(
                    """
                    UPDATE matches
                    SET state_json = ?, winner_id = ?, updated_at = ?
                    WHERE match_id = ?
                    """,
                    (payload, str(winner_id) if winner_id is not None else None, now, match_id),
                )
            else:
                conn.execute(
                    """
                    UPDATE matches
                    SET state_json = ?, status = ?, winner_id = ?, updated_at = ?
                    WHERE match_id = ?
                    """,
                    (payload, status, str(winner_id) if winner_id is not None else None, now, match_id),
                )
            conn.commit()

    def record_two_player_result(
        self,
        match_id: str,
        player1_id: int | str,
        player2_id: int | str,
        winner_id: int | str | None,
        game_type: str | None = None,
        mode: str = "chat",
        reason: str = "",
    ) -> dict[str, Any] | None:
        """Update per-game ELO, global ELO, XP, W/L/D counters, and match history once per match."""
        p1 = str(player1_id)
        p2 = str(player2_id)
        if p1 == p2 or p1.startswith("ai_") or p2.startswith("ai_"):
            return None

        with self._lock, self._connect() as conn:
            match_row = conn.execute(
                "SELECT game_type, mode, result_recorded FROM matches WHERE match_id = ?",
                (match_id,),
            ).fetchone()
            if match_row and match_row["result_recorded"]:
                return None

            resolved_game = game_type or (match_row["game_type"] if match_row else "general")
            resolved_mode = match_row["mode"] if match_row else mode

            row1 = conn.execute("SELECT * FROM players WHERE user_id = ?", (p1,)).fetchone()
            row2 = conn.execute("SELECT * FROM players WHERE user_id = ?", (p2,)).fetchone()
            if not row1 or not row2:
                return None

            now = time.time()
            # Ensure per-game rating rows exist
            for uid in (p1, p2):
                conn.execute(
                    """
                    INSERT OR IGNORE INTO game_ratings (user_id, game_type, elo, wins, losses, draws, updated_at)
                    VALUES (?, ?, 1200.0, 0, 0, 0, ?)
                    """,
                    (uid, resolved_game, now),
                )

            gr1 = conn.execute(
                "SELECT elo FROM game_ratings WHERE user_id = ? AND game_type = ?",
                (p1, resolved_game),
            ).fetchone()
            gr2 = conn.execute(
                "SELECT elo FROM game_ratings WHERE user_id = ? AND game_type = ?",
                (p2, resolved_game),
            ).fetchone()

            r1_game = float(gr1["elo"])
            r2_game = float(gr2["elo"])
            r1_global = float(row1["elo"])
            r2_global = float(row2["elo"])

            def _calc_elo(ra: float, rb: float, sa: float, sb: float) -> tuple[float, float]:
                ea = 1.0 / (1.0 + 10.0 ** ((rb - ra) / 400.0))
                eb = 1.0 - ea
                k = 32.0
                return round(ra + k * (sa - ea), 1), round(rb + k * (sb - eb), 1)

            if winner_id is None:
                s1, s2 = 0.5, 0.5
                w1, l1, d1 = 0, 0, 1
                w2, l2, d2 = 0, 0, 1
                xp1, xp2 = 25, 25
            elif str(winner_id) == p1:
                s1, s2 = 1.0, 0.0
                w1, l1, d1 = 1, 0, 0
                w2, l2, d2 = 0, 1, 0
                xp1, xp2 = 50, 15
            else:
                s1, s2 = 0.0, 1.0
                w1, l1, d1 = 0, 1, 0
                w2, l2, d2 = 1, 0, 0
                xp1, xp2 = 15, 50

            new_r1_game, new_r2_game = _calc_elo(r1_game, r2_game, s1, s2)
            new_r1_global, new_r2_global = _calc_elo(r1_global, r2_global, s1, s2)

            conn.execute(
                """
                UPDATE game_ratings
                SET elo = ?, wins = wins + ?, losses = losses + ?, draws = draws + ?, updated_at = ?
                WHERE user_id = ? AND game_type = ?
                """,
                (new_r1_game, w1, l1, d1, now, p1, resolved_game),
            )
            conn.execute(
                """
                UPDATE game_ratings
                SET elo = ?, wins = wins + ?, losses = losses + ?, draws = draws + ?, updated_at = ?
                WHERE user_id = ? AND game_type = ?
                """,
                (new_r2_game, w2, l2, d2, now, p2, resolved_game),
            )

            conn.execute(
                """
                UPDATE players
                SET elo = ?, xp = xp + ?, wins = wins + ?, losses = losses + ?, draws = draws + ?, updated_at = ?
                WHERE user_id = ?
                """,
                (new_r1_global, xp1, w1, l1, d1, now, p1),
            )
            conn.execute(
                """
                UPDATE players
                SET elo = ?, xp = xp + ?, wins = wins + ?, losses = losses + ?, draws = draws + ?, updated_at = ?
                WHERE user_id = ?
                """,
                (new_r2_global, xp2, w2, l2, d2, now, p2),
            )

            conn.execute(
                """
                INSERT INTO match_history (
                    match_id, game_type, mode, player1_id, player1_name,
                    player2_id, player2_name, winner_id, reason,
                    p1_elo_delta, p2_elo_delta, created_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    match_id,
                    resolved_game,
                    resolved_mode,
                    p1,
                    row1["display_name"],
                    p2,
                    row2["display_name"],
                    str(winner_id) if winner_id is not None else None,
                    reason,
                    round(new_r1_game - r1_game, 1),
                    round(new_r2_game - r2_game, 1),
                    now,
                ),
            )

            if match_row:
                conn.execute(
                    "UPDATE matches SET result_recorded = 1, updated_at = ? WHERE match_id = ?",
                    (now, match_id),
                )
            conn.commit()
            return {
                p1: {
                    "old_elo": r1_game,
                    "new_elo": new_r1_game,
                    "delta": round(new_r1_game - r1_game, 1),
                    "xp_gained": xp1,
                },
                p2: {
                    "old_elo": r2_game,
                    "new_elo": new_r2_game,
                    "delta": round(new_r2_game - r2_game, 1),
                    "xp_gained": xp2,
                },
            }

    def get_leaderboard(self, limit: int = 10, game_type: str | None = None) -> list[dict[str, Any]]:
        with self._lock, self._connect() as conn:
            if game_type and game_type != "overall":
                rows = conn.execute(
                    """
                    SELECT p.user_id, p.username, p.display_name, p.player_num, p.public_id, p.xp,
                           gr.elo, gr.wins, gr.losses, gr.draws
                    FROM game_ratings gr
                    JOIN players p ON p.user_id = gr.user_id
                    WHERE gr.game_type = ? AND (gr.wins + gr.losses + gr.draws) > 0
                    ORDER BY gr.elo DESC, gr.wins DESC
                    LIMIT ?
                    """,
                    (game_type, limit),
                ).fetchall()
            else:
                rows = conn.execute(
                    """
                    SELECT user_id, username, display_name, player_num, public_id, elo, xp, wins, losses, draws
                    FROM players
                    WHERE (wins + losses + draws) > 0 AND user_id NOT LIKE ?
                    ORDER BY elo DESC, wins DESC
                    LIMIT ?
                    """,
                    ("ai_%", limit),
                ).fetchall()
                if not rows:
                    rows = conn.execute(
                        """
                        SELECT user_id, username, display_name, player_num, public_id, elo, xp, wins, losses, draws
                        FROM players
                        WHERE user_id NOT LIKE ?
                        ORDER BY elo DESC, xp DESC, updated_at DESC
                        LIMIT ?
                        """,
                        ("ai_%", limit),
                    ).fetchall()

            result = []
            did_write = False
            for r in rows:
                item = dict(r)
                if not item.get("public_id") or item.get("player_num") is None:
                    seq, pub = self._ensure_player_public_id(conn, str(item["user_id"]))
                    item["player_num"] = seq
                    item["public_id"] = pub
                    did_write = True
                lvl, _, _ = compute_level(int(item.get("xp", 0)))
                item["level"] = lvl
                item["tier"] = get_rank_tier(float(item["elo"]))
                result.append(item)
            if did_write:
                conn.commit()
            return result

    def list_members(self, limit: int = 36) -> list[dict[str, Any]]:
        with self._lock, self._connect() as conn:
            rows = conn.execute(
                """
                SELECT user_id, username, display_name, player_num, public_id, elo, xp, coins, is_premier, wins, losses, draws
                FROM players
                WHERE user_id NOT LIKE ?
                ORDER BY (CASE WHEN (wins + losses + draws) > 0 THEN 1 ELSE 0 END) DESC,
                         COALESCE(is_premier, 0) DESC,
                         elo DESC,
                         xp DESC,
                         updated_at DESC
                LIMIT ?
                """,
                ("ai_%", max(1, min(int(limit), 100))),
            ).fetchall()
            result = []
            did_write = False
            for r in rows:
                item = dict(r)
                if not item.get("public_id") or item.get("player_num") is None:
                    seq, pub = self._ensure_player_public_id(conn, str(item["user_id"]))
                    item["player_num"] = seq
                    item["public_id"] = pub
                    did_write = True
                lvl, _, _ = compute_level(int(item.get("xp", 0)))
                item["level"] = lvl
                item["tier"] = get_rank_tier(float(item.get("elo", 1200.0)))
                item["coins"] = int(item.get("coins") if item.get("coins") is not None else 1000)
                item["is_premier"] = bool(item.get("is_premier", 0))
                result.append(item)
            if did_write:
                conn.commit()
            return result

    def get_match_history(self, user_id: int | str, limit: int = 15) -> list[dict[str, Any]]:
        uid = str(user_id)
        with self._lock, self._connect() as conn:
            rows = conn.execute(
                """
                SELECT * FROM match_history
                WHERE player1_id = ? OR player2_id = ?
                ORDER BY created_at DESC
                LIMIT ?
                """,
                (uid, uid, limit),
            ).fetchall()
            return [dict(r) for r in rows]

    def add_custom_game(
        self,
        title: str,
        url: str,
        icon: str = "🎮",
        description: str = "",
        image_url: str = "",
    ) -> dict[str, Any]:
        now = time.time()
        clean_title = (title or "Custom Game").strip()[:64]
        clean_url = (url or "").strip()
        clean_icon = (icon or "🎮").strip()[:8]
        clean_desc = (description or "").strip()[:200]
        clean_img = (image_url or "").strip()
        with self._lock, self._connect() as conn:
            cur = conn.execute(
                """
                INSERT INTO custom_games (title, url, icon, description, image_url, is_active, created_at)
                VALUES (?, ?, ?, ?, ?, 1, ?)
                """,
                (clean_title, clean_url, clean_icon, clean_desc, clean_img, now),
            )
            conn.commit()
            row = conn.execute("SELECT * FROM custom_games WHERE id = ?", (cur.lastrowid,)).fetchone()
            return dict(row)

    def list_custom_games(self, only_active: bool = True) -> list[dict[str, Any]]:
        with self._lock, self._connect() as conn:
            query = "SELECT * FROM custom_games"
            if only_active:
                query += " WHERE is_active = 1"
            query += " ORDER BY id DESC"
            rows = conn.execute(query).fetchall()
            if not rows:
                self._seed_default_custom_games(conn)
                conn.commit()
                rows = conn.execute(query).fetchall()
            seen_urls = set()
            unique_games = []
            for r in rows:
                d = dict(r)
                u = d.get("url", "").strip().rstrip("/").lower()
                if u and u in seen_urls:
                    continue
                seen_urls.add(u)
                unique_games.append(d)
            return unique_games

    def update_custom_game(
        self,
        game_id: int | str,
        title: str,
        url: str,
        icon: str = "🎮",
        description: str = "",
        image_url: str = "",
    ) -> dict[str, Any] | None:
        with self._lock, self._connect() as conn:
            conn.execute(
                """
                UPDATE custom_games
                SET title = ?, url = ?, icon = ?, description = ?, image_url = ?
                WHERE id = ?
                """,
                (title, url, icon, description, image_url, int(game_id)),
            )
            conn.commit()
            row = conn.execute("SELECT * FROM custom_games WHERE id = ?", (int(game_id),)).fetchone()
            return dict(row) if row else None

    def delete_custom_game(self, game_id: int | str) -> bool:
        with self._lock, self._connect() as conn:
            cur = conn.execute("DELETE FROM custom_games WHERE id = ?", (int(game_id),))
            conn.commit()
            return cur.rowcount > 0

    def get_custom_game(self, game_id: int | str) -> dict[str, Any] | None:
        with self._lock, self._connect() as conn:
            row = conn.execute("SELECT * FROM custom_games WHERE id = ?", (int(game_id),)).fetchone()
            return dict(row) if row else None

    # --- Promotional Hero Banners / Sliding Window ---
    def list_promo_banners(self, only_active: bool = True) -> list[dict[str, Any]]:
        with self._lock, self._connect() as conn:
            query = "SELECT * FROM promo_banners"
            if only_active:
                query += " WHERE is_active = 1"
            query += " ORDER BY order_idx ASC, id ASC"
            rows = conn.execute(query).fetchall()
            if not rows:
                self._seed_default_promo_banners(conn)
                conn.commit()
                rows = conn.execute(query).fetchall()

            # Map game_url to custom_games for live logo synchronization
            cg_map = {}
            for cg in conn.execute("SELECT url, title, icon, image_url FROM custom_games").fetchall():
                u = (cg["url"] or "").strip().rstrip("/").lower()
                if u:
                    cg_map[u] = dict(cg)

            banners = []
            for r in rows:
                b = dict(r)
                g_url = (b.get("game_url") or "").strip().rstrip("/").lower()
                cg = cg_map.get(g_url)
                if cg:
                    b["game_current_image"] = cg.get("image_url", "")
                    b["game_current_title"] = cg.get("title", "")
                    b["game_current_icon"] = cg.get("icon", "")
                    # If banner's image_url is empty OR if the game has an updated custom logo, synchronize!
                    if not b.get("image_url"):
                        b["image_url"] = cg.get("image_url", "")
                    elif cg.get("image_url") and (cg["image_url"].startswith("data:image/") or "/static/thumbnails/" in cg["image_url"]):
                        # Auto-propagate newly changed game logos to the sliding banner unless specifically overridden
                        b["image_url"] = cg["image_url"]
                banners.append(b)
            return banners

    def add_promo_banner(
        self,
        title: str,
        badge: str = "",
        badge2: str = "",
        description: str = "",
        image_url: str = "",
        game_url: str = "",
        game_title: str = "",
        game_icon: str = "🎮",
        bg_theme: str = "slide-aviator",
        order_idx: int = 0,
        is_active: int = 1,
    ) -> dict[str, Any]:
        now = time.time()
        clean_title = (title or "Featured Game").strip()[:64]
        with self._lock, self._connect() as conn:
            cur = conn.execute(
                """
                INSERT INTO promo_banners (title, badge, badge2, description, image_url, game_url, game_title, game_icon, bg_theme, order_idx, is_active, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (clean_title, badge.strip()[:48], badge2.strip()[:48], description.strip()[:240], image_url.strip(), game_url.strip(), game_title.strip()[:64], (game_icon or "🎮").strip()[:8], bg_theme.strip()[:32], int(order_idx), int(is_active), now),
            )
            conn.commit()
            row = (
                conn.execute("SELECT * FROM promo_banners WHERE id = ?", (cur.lastrowid,)).fetchone()
                if cur.lastrowid is not None
                else conn.execute("SELECT * FROM promo_banners ORDER BY id DESC LIMIT 1").fetchone()
            )
            return dict(row) if row else {}

    def update_promo_banner(
        self,
        banner_id: int | str,
        title: str,
        badge: str = "",
        badge2: str = "",
        description: str = "",
        image_url: str = "",
        game_url: str = "",
        game_title: str = "",
        game_icon: str = "🎮",
        bg_theme: str = "slide-aviator",
        order_idx: int = 0,
        is_active: int = 1,
    ) -> dict[str, Any] | None:
        clean_title = (title or "Featured Game").strip()[:64]
        with self._lock, self._connect() as conn:
            conn.execute(
                """
                UPDATE promo_banners
                SET title = ?, badge = ?, badge2 = ?, description = ?, image_url = ?, game_url = ?, game_title = ?, game_icon = ?, bg_theme = ?, order_idx = ?, is_active = ?
                WHERE id = ?
                """,
                (clean_title, badge.strip()[:48], badge2.strip()[:48], description.strip()[:240], image_url.strip(), game_url.strip(), game_title.strip()[:64], (game_icon or "🎮").strip()[:8], bg_theme.strip()[:32], int(order_idx), int(is_active), int(banner_id)),
            )
            conn.commit()
            row = conn.execute("SELECT * FROM promo_banners WHERE id = ?", (int(banner_id),)).fetchone()
            return dict(row) if row else None

    def delete_promo_banner(self, banner_id: int | str) -> bool:
        with self._lock, self._connect() as conn:
            cur = conn.execute("DELETE FROM promo_banners WHERE id = ?", (int(banner_id),))
            conn.commit()
            return cur.rowcount > 0

    def get_promo_banner(self, banner_id: int | str) -> dict[str, Any] | None:
        with self._lock, self._connect() as conn:
            row = conn.execute("SELECT * FROM promo_banners WHERE id = ?", (int(banner_id),)).fetchone()
            return dict(row) if row else None

    # --- Advertisements & Promotion Products ---
    def list_promo_ads(self, only_active: bool = False) -> list[dict[str, Any]]:
        with self._lock, self._connect() as conn:
            q = "SELECT * FROM promo_ads WHERE is_active = 1 ORDER BY id DESC" if only_active else "SELECT * FROM promo_ads ORDER BY id DESC"
            rows = conn.execute(q).fetchall()
            return [dict(r) for r in rows]

    def add_promo_ad(
        self,
        title: str,
        description: str = "",
        ad_type: str = "banner_inline",
        media_url: str = "",
        target_url: str = "",
        cta_label: str = "Learn More",
        skip_seconds: int = 30,
        reward_coins: int = 100,
        is_active: int = 1,
    ) -> dict[str, Any]:
        now = time.time()
        with self._lock, self._connect() as conn:
            cur = conn.execute(
                """
                INSERT INTO promo_ads (title, description, ad_type, media_url, target_url, cta_label, skip_seconds, reward_coins, is_active, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    (title or "Sponsored Offer").strip()[:80],
                    (description or "").strip()[:240],
                    (ad_type or "banner_inline").strip()[:32],
                    (media_url or "").strip(),
                    (target_url or "").strip(),
                    (cta_label or "Learn More").strip()[:32],
                    max(0, int(skip_seconds)),
                    max(0, int(reward_coins)),
                    int(is_active),
                    now,
                ),
            )
            conn.commit()
            row = (
                conn.execute("SELECT * FROM promo_ads WHERE id = ?", (cur.lastrowid,)).fetchone()
                if cur.lastrowid is not None
                else conn.execute("SELECT * FROM promo_ads ORDER BY id DESC LIMIT 1").fetchone()
            )
            return dict(row) if row else {}

    def update_promo_ad(
        self,
        ad_id: int | str,
        is_active: int | None = None,
        title: str | None = None,
        description: str | None = None,
        ad_type: str | None = None,
        media_url: str | None = None,
        target_url: str | None = None,
        cta_label: str | None = None,
        skip_seconds: int | None = None,
        reward_coins: int | None = None,
    ) -> dict[str, Any] | None:
        with self._lock, self._connect() as conn:
            row = conn.execute("SELECT * FROM promo_ads WHERE id = ?", (int(ad_id),)).fetchone()
            if not row:
                return None
            cur_d = dict(row)
            conn.execute(
                """
                UPDATE promo_ads
                SET title = ?, description = ?, ad_type = ?, media_url = ?, target_url = ?, cta_label = ?, skip_seconds = ?, reward_coins = ?, is_active = ?
                WHERE id = ?
                """,
                (
                    (title if title is not None else cur_d["title"]).strip()[:80],
                    (description if description is not None else cur_d["description"]).strip()[:240],
                    (ad_type if ad_type is not None else cur_d["ad_type"]).strip()[:32],
                    (media_url if media_url is not None else cur_d["media_url"]).strip(),
                    (target_url if target_url is not None else cur_d["target_url"]).strip(),
                    (cta_label if cta_label is not None else cur_d["cta_label"]).strip()[:32],
                    max(0, int(skip_seconds if skip_seconds is not None else cur_d["skip_seconds"])),
                    max(0, int(reward_coins if reward_coins is not None else cur_d["reward_coins"])),
                    int(is_active if is_active is not None else cur_d["is_active"]),
                    int(ad_id),
                ),
            )
            conn.commit()
            updated = conn.execute("SELECT * FROM promo_ads WHERE id = ?", (int(ad_id),)).fetchone()
            return dict(updated) if updated else None

    def delete_promo_ad(self, ad_id: int | str) -> bool:
        with self._lock, self._connect() as conn:
            cur = conn.execute("DELETE FROM promo_ads WHERE id = ?", (int(ad_id),))
            conn.commit()
            return cur.rowcount > 0

    # --- Mandatory / Rewarded Channel & Group Subscribe Tasks ---
    def list_subscribe_tasks(self, only_active: bool = False) -> list[dict[str, Any]]:
        with self._lock, self._connect() as conn:
            q = "SELECT * FROM subscribe_tasks WHERE is_active = 1 ORDER BY is_required DESC, id ASC" if only_active else "SELECT * FROM subscribe_tasks ORDER BY is_required DESC, id ASC"
            rows = conn.execute(q).fetchall()
            return [dict(r) for r in rows]

    def add_subscribe_task(
        self,
        title: str,
        chat_id: str,
        invite_url: str,
        kind: str = "channel",
        reward_coins: int = 200,
        is_required: int = 1,
    ) -> dict[str, Any]:
        now = time.time()
        clean_chat = chat_id.strip()
        if clean_chat and not clean_chat.startswith("@") and not clean_chat.lstrip("-").isdigit():
            clean_chat = f"@{clean_chat}"
        with self._lock, self._connect() as conn:
            cur = conn.execute(
                """
                INSERT INTO subscribe_tasks (title, chat_id, invite_url, kind, reward_coins, is_required, is_active, created_at)
                VALUES (?, ?, ?, ?, ?, ?, 1, ?)
                """,
                (
                    (title or "Official Channel").strip()[:64],
                    clean_chat[:64],
                    invite_url.strip(),
                    (kind or "channel").strip()[:16],
                    max(0, int(reward_coins)),
                    int(is_required),
                    now,
                ),
            )
            conn.commit()
            row = (
                conn.execute("SELECT * FROM subscribe_tasks WHERE id = ?", (cur.lastrowid,)).fetchone()
                if cur.lastrowid is not None
                else conn.execute("SELECT * FROM subscribe_tasks ORDER BY id DESC LIMIT 1").fetchone()
            )
            return dict(row) if row else {}

    def delete_subscribe_task(self, task_id: int | str) -> bool:
        with self._lock, self._connect() as conn:
            conn.execute("DELETE FROM user_task_claims WHERE task_id = ?", (int(task_id),))
            cur = conn.execute("DELETE FROM subscribe_tasks WHERE id = ?", (int(task_id),))
            conn.commit()
            return cur.rowcount > 0

    def get_user_claimed_task_ids(self, user_id: str) -> set[int]:
        with self._lock, self._connect() as conn:
            rows = conn.execute(
                "SELECT task_id FROM user_task_claims WHERE user_id = ?",
                (str(user_id),),
            ).fetchall()
            return {int(r["task_id"]) for r in rows}

    def claim_subscribe_task(self, user_id: str, task_id: int | str, reward_coins: int = 0) -> bool:
        uid = str(user_id)
        tid = int(task_id)
        now = time.time()
        with self._lock, self._connect() as conn:
            existing = conn.execute(
                "SELECT 1 FROM user_task_claims WHERE user_id = ? AND task_id = ?",
                (uid, tid),
            ).fetchone()
            if existing:
                return False
            conn.execute(
                "INSERT INTO user_task_claims (user_id, task_id, claimed_at) VALUES (?, ?, ?)",
                (uid, tid, now),
            )
            if reward_coins > 0:
                conn.execute(
                    "UPDATE players SET coins = coins + ?, updated_at = ? WHERE user_id = ?",
                    (int(reward_coins), now, uid),
                )
            conn.commit()
            return True

    # ── Tournaments ──

    def _seed_default_tournaments(self, conn: Any) -> None:
        now = time.time()
        defaults = [
            (
                "Aviator Sky High Cup",
                "aviator",
                "Aviator Rocket",
                "🚀",
                "LIVE",
                0,
                2500,
                1250,
                750,
                "Cash out at the highest multiplier before the rocket flies away!",
                now + 72 * 3600,
            ),
            (
                "Grandmaster Chess Blitz",
                "chess",
                "Chess Master",
                "♟️",
                "DAILY",
                50,
                1500,
                750,
                400,
                "Outsmart the AI or opponents in fast-paced blitz chess.",
                now + 24 * 3600,
            ),
            (
                "Knife Master Knockout",
                "knife",
                "Knife Master",
                "🗡️",
                "HOT",
                25,
                1000,
                500,
                250,
                "Hit every target without colliding with existing blades.",
                now + 48 * 3600,
            ),
            (
                "Virus Breaker Swarm Cup",
                "virus",
                "Virus Breaker",
                "🦠",
                "OPEN",
                0,
                1200,
                600,
                300,
                "Eliminate waves of viruses and climb to the top of the leaderboard.",
                now + 96 * 3600,
            ),
        ]
        for title, gkey, gtitle, icon, badge, fee, r1, r2, r3, desc, ends_at in defaults:
            conn.execute(
                """
                INSERT INTO tournaments (
                    title, game_key, game_title, icon, badge, entry_fee,
                    reward_1st, reward_2nd, reward_3rd, description, ends_at, active, created_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
                """,
                (title, gkey, gtitle, icon, badge, fee, r1, r2, r3, desc, ends_at, now),
            )

    def list_tournaments(self, only_active: bool = True) -> list[dict[str, Any]]:
        with self._lock, self._connect() as conn:
            if only_active:
                rows = conn.execute(
                    """
                    SELECT t.*,
                           (SELECT COUNT(*) FROM tournament_entries e WHERE e.tournament_id = t.id) AS entries_count
                    FROM tournaments t
                    WHERE t.active = 1
                    ORDER BY t.id DESC
                    """
                ).fetchall()
            else:
                rows = conn.execute(
                    """
                    SELECT t.*,
                           (SELECT COUNT(*) FROM tournament_entries e WHERE e.tournament_id = t.id) AS entries_count
                    FROM tournaments t
                    ORDER BY t.id DESC
                    """
                ).fetchall()
            return [dict(r) for r in rows]

    def get_tournament_details(self, tournament_id: int | str) -> dict[str, Any] | None:
        tid = int(tournament_id)
        with self._lock, self._connect() as conn:
            t_row = conn.execute("SELECT * FROM tournaments WHERE id = ?", (tid,)).fetchone()
            if not t_row:
                return None
            entries = conn.execute(
                """
                SELECT user_id, display_name, best_score, joined_at, updated_at
                FROM tournament_entries
                WHERE tournament_id = ?
                ORDER BY best_score DESC, joined_at ASC
                """,
                (tid,),
            ).fetchall()
            data = dict(t_row)
            ranked = []
            for idx, r in enumerate(entries, start=1):
                entry = dict(r)
                entry["rank"] = idx
                ranked.append(entry)
            data["entries"] = ranked
            data["entries_count"] = len(ranked)
            return data

    def create_tournament(
        self,
        *,
        title: str,
        game_key: str,
        game_title: str = "",
        icon: str = "🏆",
        badge: str = "LIVE",
        entry_fee: int = 0,
        reward_1st: int = 1000,
        reward_2nd: int = 500,
        reward_3rd: int = 250,
        description: str = "",
        duration_hours: int = 48,
    ) -> dict[str, Any]:
        now = time.time()
        ends_at = now + max(1, int(duration_hours)) * 3600
        with self._lock, self._connect() as conn:
            cur = conn.execute(
                """
                INSERT INTO tournaments (
                    title, game_key, game_title, icon, badge, entry_fee,
                    reward_1st, reward_2nd, reward_3rd, description, ends_at, active, created_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
                """,
                (
                    title.strip()[:80],
                    game_key.strip()[:80],
                    (game_title or game_key).strip()[:80],
                    (icon or "🏆").strip()[:10],
                    (badge or "LIVE").strip()[:20],
                    max(0, int(entry_fee)),
                    max(0, int(reward_1st)),
                    max(0, int(reward_2nd)),
                    max(0, int(reward_3rd)),
                    description.strip()[:300],
                    ends_at,
                    now,
                ),
            )
            conn.commit()
            row = conn.execute("SELECT * FROM tournaments WHERE id = ?", (cur.lastrowid,)).fetchone()
            data = dict(row) if row else {}
            data["entries_count"] = 0
            return data

    def delete_tournament(self, tournament_id: int | str) -> bool:
        tid = int(tournament_id)
        with self._lock, self._connect() as conn:
            conn.execute("DELETE FROM tournament_entries WHERE tournament_id = ?", (tid,))
            cur = conn.execute("DELETE FROM tournaments WHERE id = ?", (tid,))
            conn.commit()
            return cur.rowcount > 0

    def join_tournament(
        self,
        tournament_id: int | str,
        user_id: str,
        display_name: str = "Player",
    ) -> dict[str, Any]:
        tid = int(tournament_id)
        uid = str(user_id)
        now = time.time()
        with self._lock, self._connect() as conn:
            t_row = conn.execute("SELECT * FROM tournaments WHERE id = ? AND active = 1", (tid,)).fetchone()
            if not t_row:
                return {"ok": False, "error": "Tournament not found"}
            existing = conn.execute(
                "SELECT * FROM tournament_entries WHERE tournament_id = ? AND user_id = ?",
                (tid, uid),
            ).fetchone()
            if existing:
                return {"ok": True, "already_joined": True, "entry": dict(existing)}
            fee = int(t_row["entry_fee"] or 0)
            if fee > 0:
                p_row = conn.execute("SELECT coins FROM players WHERE user_id = ?", (uid,)).fetchone()
                current_coins = int(p_row["coins"]) if p_row else 0
                if current_coins < fee:
                    return {
                        "ok": False,
                        "error": f"Insufficient coins ({current_coins} / {fee} required)",
                    }
                conn.execute(
                    "UPDATE players SET coins = coins - ?, updated_at = ? WHERE user_id = ?",
                    (fee, now, uid),
                )
            conn.execute(
                """
                INSERT INTO tournament_entries (tournament_id, user_id, display_name, best_score, joined_at, updated_at)
                VALUES (?, ?, ?, 0, ?, ?)
                """,
                (tid, uid, (display_name or "Player").strip()[:60], now, now),
            )
            conn.commit()
            p_after = conn.execute("SELECT coins FROM players WHERE user_id = ?", (uid,)).fetchone()
            return {
                "ok": True,
                "already_joined": False,
                "coins": int(p_after["coins"]) if p_after else 0,
            }

    def submit_tournament_score(self, tournament_id: int | str, user_id: str, score: int) -> bool:
        tid = int(tournament_id)
        uid = str(user_id)
        now = time.time()
        with self._lock, self._connect() as conn:
            row = conn.execute(
                "SELECT best_score FROM tournament_entries WHERE tournament_id = ? AND user_id = ?",
                (tid, uid),
            ).fetchone()
            if not row:
                return False
            new_score = max(int(row["best_score"] or 0), int(score))
            conn.execute(
                "UPDATE tournament_entries SET best_score = ?, updated_at = ? WHERE tournament_id = ? AND user_id = ?",
                (new_score, now, tid, uid),
            )
            conn.commit()
            return True

    def save_uploaded_media(self, filename: str, content_type: str, data: bytes) -> None:
        clean_name = Path(filename).name[:120]
        encoded = base64.b64encode(data).decode("ascii")
        now = time.time()
        with self._lock, self._connect() as conn:
            conn.execute(
                """
                INSERT INTO uploaded_media (filename, content_type, data_b64, size_bytes, created_at)
                VALUES (?, ?, ?, ?, ?)
                ON CONFLICT(filename) DO UPDATE SET
                    content_type = excluded.content_type,
                    data_b64 = excluded.data_b64,
                    size_bytes = excluded.size_bytes,
                    created_at = excluded.created_at
                """,
                (clean_name, (content_type or "application/octet-stream")[:120], encoded, len(data), now),
            )
            conn.commit()

    def get_uploaded_media(self, filename: str) -> tuple[str, bytes] | None:
        clean_name = Path(filename).name[:120]
        with self._lock, self._connect() as conn:
            row = conn.execute(
                "SELECT content_type, data_b64 FROM uploaded_media WHERE filename = ?",
                (clean_name,),
            ).fetchone()
            if not row:
                return None
            return str(row["content_type"] or "application/octet-stream"), base64.b64decode(row["data_b64"])


storage = GameStorage()
