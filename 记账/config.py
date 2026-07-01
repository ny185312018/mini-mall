"""常量集中管理：分类、数据库路径、配色、示例数据"""

CATEGORIES = ["餐饮", "交通", "购物", "娱乐", "居住", "其他"]

DB_PATH = "bookkeeper.db"

CATEGORY_COLORS = {
    "餐饮": "#FF6384",
    "交通": "#36A2EB",
    "购物": "#FFCE56",
    "娱乐": "#4BC0C0",
    "居住": "#9966FF",
    "其他": "#FF9F40",
}

SAMPLE_DATA = [
    {"amount": 35.0, "category": "餐饮", "date": "2026-06-15", "note": "午餐"},
    {"amount": 5.0, "category": "交通", "date": "2026-06-16", "note": "地铁"},
    {"amount": 199.0, "category": "购物", "date": "2026-06-17", "note": "日用品"},
    {"amount": 68.0, "category": "娱乐", "date": "2026-06-18", "note": "电影票"},
    {"amount": 3500.0, "category": "居住", "date": "2026-06-01", "note": "房租"},
    {"amount": 52.0, "category": "餐饮", "date": "2026-06-20", "note": "晚餐聚餐"},
]
