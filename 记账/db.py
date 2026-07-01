"""数据库层：建表、CRUD、统计查询。不含任何 UI 依赖。"""

import sqlite3
from pathlib import Path

import config

DB_FILE = Path(__file__).parent / config.DB_PATH


def _conn() -> sqlite3.Connection:
    conn = sqlite3.connect(str(DB_FILE))
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    return conn


def init_db() -> None:
    """建表 + 索引；空表时插入示例数据。"""
    conn = _conn()
    try:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS transactions (
                id          INTEGER PRIMARY KEY AUTOINCREMENT,
                amount      REAL     NOT NULL,
                category    TEXT     NOT NULL CHECK(category IN (
                              '餐饮','交通','购物','娱乐','居住','其他')),
                date        TEXT     NOT NULL,
                note        TEXT     DEFAULT '',
                created_at  TEXT     DEFAULT (datetime('now'))
            )
        """)
        conn.execute("CREATE INDEX IF NOT EXISTS idx_date ON transactions(date)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_category ON transactions(category)")
        conn.commit()

        cur = conn.execute("SELECT COUNT(*) AS cnt FROM transactions")
        if cur.fetchone()["cnt"] == 0:
            for item in config.SAMPLE_DATA:
                conn.execute(
                    "INSERT INTO transactions (amount, category, date, note) VALUES (?, ?, ?, ?)",
                    (item["amount"], item["category"], item["date"], item["note"]),
                )
            conn.commit()
    finally:
        conn.close()


def add_entry(amount: float, category: str, date: str, note: str) -> tuple[int, bool]:
    """插入一条记录，返回 (id, is_duplicate)。"""
    conn = _conn()
    try:
        # 检查是否已存在相同记录（金额+分类+日期+备注）
        dup = conn.execute(
            "SELECT id FROM transactions WHERE amount=? AND category=? AND date=? AND note=?",
            (amount, category, date, note),
        ).fetchone()
        if dup:
            return dup["id"], True

        cur = conn.execute(
            "INSERT INTO transactions (amount, category, date, note) VALUES (?, ?, ?, ?)",
            (amount, category, date, note),
        )
        conn.commit()
        return cur.lastrowid, False
    finally:
        conn.close()


def get_entries(month: str | None = None, category: str | None = None) -> list[dict]:
    """查询记录，支持月份和分类筛选。"""
    conn = _conn()
    try:
        sql = "SELECT id, amount, category, date, note FROM transactions WHERE 1=1"
        params: list = []
        if month:
            sql += " AND substr(date, 1, 7) = ?"
            params.append(month)
        if category and category != "全部":
            sql += " AND category = ?"
            params.append(category)
        sql += " ORDER BY date DESC, id DESC"
        cur = conn.execute(sql, params)
        return [dict(row) for row in cur.fetchall()]
    finally:
        conn.close()


def delete_entry(entry_id: int) -> bool:
    """按 id 删除，返回是否成功。"""
    conn = _conn()
    try:
        cur = conn.execute("DELETE FROM transactions WHERE id = ?", (entry_id,))
        conn.commit()
        return cur.rowcount > 0
    finally:
        conn.close()


def get_stats(year_month: str) -> list[dict]:
    """统计某月各分类的总金额和笔数，按金额降序。"""
    conn = _conn()
    try:
        sql = """
            SELECT category,
                   COUNT(*) AS cnt,
                   ROUND(SUM(amount), 2) AS total
            FROM transactions
            WHERE substr(date, 1, 7) = ?
            GROUP BY category
            ORDER BY total DESC
        """
        cur = conn.execute(sql, (year_month,))
        return [dict(row) for row in cur.fetchall()]
    finally:
        conn.close()


def get_available_months() -> list[str]:
    """获取数据库中所有有记录的月份，按时间倒序。"""
    conn = _conn()
    try:
        cur = conn.execute(
            "SELECT DISTINCT substr(date, 1, 7) AS ym "
            "FROM transactions ORDER BY ym DESC"
        )
        return [row["ym"] for row in cur.fetchall()]
    finally:
        conn.close()