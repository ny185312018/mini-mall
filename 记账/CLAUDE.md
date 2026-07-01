---
description: 记账工具项目指南 — 文件结构、开发规范、运行方式
---

# 记账工具 (Bookkeeper)

## 项目概述
基于 Streamlit + SQLite3 的本地 Web 记账应用，6个预设分类，支持增删查改和统计图表。

## 文件结构
```
记账/
  app.py              # Streamlit 入口：初始化 + 侧边栏 + st.tabs 路由
  config.py           # 常量：分类、数据库路径、配色、示例数据
  db.py               # 数据库层：init_db + CRUD + 统计查询
  ui_add.py           # Tab1 添加记录页面组件
  ui_list.py          # Tab2 记录列表页面组件
  ui_stats.py         # Tab3 统计图表页面组件
  requirements.txt    # streamlit
```

## 快速开始
```bash
pip install -r requirements.txt
streamlit run app.py
```
浏览器自动打开 http://localhost:8501

## 开发规范

### 文件职责（严格隔离）
- **app.py**：仅编排 UI 流程，不调用任何 SQL
- **config.py**：仅存常量，无函数
- **db.py**：仅数据库操作，不含任何 st. 调用
- **ui_*.py**：仅渲染函数，参数来自父级，不直接读侧边栏

### 数据库约定
- 表名 `transactions`，字段 id/amount/category/date/note/created_at
- 所有查询必须用参数化 `?` 占位符
- `sqlite3.Row` 作为 row_factory 返回字典式结果

### UI 约定
- 每个页面组件导出一个 `render_xxx()` 函数
- 删除按钮用 `st.button` + `key=f"del_{id}"` 区分
- 表单用 `st.form()` 包裹，提交后自动刷新

### 代码风格
- 简洁优先，不写多余注释
- 函数名见名知意：add_entry / get_entries / delete_entry / get_stats
- 错误处理用 st.error() 提示，不吞异常

## 预设分类
餐饮、交通、购物、娱乐、居住、其他
