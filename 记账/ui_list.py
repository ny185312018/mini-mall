"""Tab2: 记录列表页面组件（含筛选和删除）。"""

import streamlit as st
import db


def render_list_page(month_filter: str | None, category_filter: str | None) -> None:
    entries = db.get_entries(month=month_filter, category=category_filter)

    if not entries:
        st.info("暂无记录")
        return

    col_del = st.columns([0.6, 0.1, 0.8, 1.0, 2.5, 0.8])[0]
    with col_del:
        if st.button("🗑️ 清空全部", width="stretch"):
            st.warning("清空全部不可恢复，确定吗？")
            if st.button("确认清空", key="confirm_clear"):
                for e in entries:
                    db.delete_entry(e["id"])
                st.success("已清空全部记录")
                st.rerun()

    data = []
    for e in entries:
        data.append({
            "ID": e["id"],
            "日期": e["date"],
            "分类": e["category"],
            "金额": f"¥{e['amount']:.2f}",
            "备注": e["note"],
        })

    import pandas as pd
    df = pd.DataFrame(data)
    st.dataframe(df, width="stretch", hide_index=True)

    for e in entries:
        col_id, col_btn = st.columns([4, 1])
        with col_btn:
            if st.button("删除", key=f"del_{e['id']}"):
                if db.delete_entry(e["id"]):
                    st.success(f"ID {e['id']} 已删除")
                    st.rerun()
                else:
                    st.error("删除失败")
