"""Tab1: 添加记录表单页面组件。"""

import streamlit as st
import db
import config


def render_add_form() -> None:
    default_date = st.session_state.get("default_date", None)

    with st.form("add_form"):
        amount = st.number_input("金额", min_value=0.01, step=1.0, format="%.2f")
        category = st.selectbox("分类", config.CATEGORIES)
        date = st.date_input("日期", value=default_date)
        note = st.text_input("备注", placeholder="选填")
        submitted = st.form_submit_button("添加")

    if submitted:
        if date is None:
            st.toast("请选择日期")
            return
        st.session_state.default_date = date
        date_str = date.strftime("%Y-%m-%d")
        try:
            new_id, is_dup = db.add_entry(amount, category, date_str, note)
            if is_dup:
                st.toast("该记录已存在，未重复添加")
            else:
                st.toast("添加成功！ID: " + str(new_id))
        except Exception as e:
            st.toast("添加失败: " + str(e))