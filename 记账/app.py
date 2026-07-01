"""记账工具入口：初始化 + 侧边栏 + 三个标签页。"""

import streamlit as st
import db
import config
from ui_add import render_add_form
from ui_list import render_list_page
from ui_stats import render_stats_page

st.set_page_config(page_title="记账工具", layout="wide")
st.title("我的记账本")

db.init_db()

# 每次重新渲染都重新查月份，确保最新
months = db.get_available_months()

# 从 session_state 恢复上次选择，若无效则回退到最新月份
cur = st.session_state.get("selected_month", None)
if cur is None or cur == "全部" or (cur != "全部" and cur not in months):
    cur = months[0] if months else "全部"
st.session_state.selected_month = cur

with st.sidebar:
    # 用 cur 而不是 st.session_state.selected_month 来计算 index
    sel_month = st.selectbox(
        "月份筛选",
        options=["全部"] + months,
        index=0 if cur == "全部" else months.index(cur) + 1,
    )
    sel_cat = st.selectbox(
        "分类筛选",
        options=["全部"] + config.CATEGORIES,
        index=0,
    )

st.session_state.selected_month = sel_month

month_filter = None if sel_month == "全部" else sel_month
cat_filter = None if sel_cat == "全部" else sel_cat

tab1, tab2, tab3 = st.tabs(["添加记录", "记录列表", "统计图表"])

with tab1:
    render_add_form()

with tab2:
    render_list_page(month_filter, cat_filter)

with tab3:
    render_stats_page(month_filter if month_filter else (months[0] if months else None))