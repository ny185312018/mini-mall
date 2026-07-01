"""Tab3: 统计图表页面组件。"""

import streamlit as st
import db
import config
import pandas as pd


def render_stats_page(selected_ym: str) -> None:
    if not selected_ym:
        st.info("请选择一个月份查看统计")
        return

    stats = db.get_stats(selected_ym)

    if not stats:
        st.info(f"{selected_ym} 暂无记录")
        return

    df = pd.DataFrame(stats)

    # 柱状图（用 altair 实现分类着色，避免 st.bar_chart color 参数长度限制）
    import altair as alt

    chart_df = df.copy()
    chart_df["total"] = chart_df["total"].round(2)
    chart = (
        alt.Chart(chart_df)
        .mark_bar()
        .encode(
            x=alt.X("category:O", sort="-y", title="分类"),
            y=alt.Y("total:Q", title="金额 (¥)"),
            color=alt.Color("category:N", scale=alt.Scale(scheme="category10")),
            tooltip=["category", "cnt", "total"],
        )
    )
    st.altair_chart(chart, width="stretch")

    # 统计表
    st.markdown("**统计表**")
    df_display = df.copy()
    df_display["金额"] = df_display["total"].apply(lambda x: f"¥{x:.2f}")
    df_display.drop(columns=["total"], inplace=True)
    st.dataframe(df_display, width="stretch", hide_index=True)

    total_all = df["total"].sum()
    st.caption(f"本月合计: ¥{total_all:.2f} | 共 {df['cnt'].sum()} 笔")
