# Mini Mall — 微型电商项目

## 项目概述

Mini Mall 是一个微型电商 Web 应用，支持用户注册登录、商品浏览、购物车管理和订单结算等核心电商功能。

## 技术栈

| 层级 | 技术 | 版本 |
|------|------|------|
| 框架 | Next.js | 14.2.x (App Router) |
| 语言 | TypeScript | 5.9.x |
| 构建 | Vite | 8.1.x |
| UI | React + React DOM | 18.3.x |
| 样式 | Tailwind CSS | 3.4.x |
| 状态管理 | Zustand | 4.5.x |
| 表单 | React Hook Form | 7.65.x |
| HTTP | Axios | 1.13.x |
| 认证 | NextAuth (jsw) | 4.24.x |
| 数据库 | PostgreSQL | 16.x |
| ORM | Prisma | 5.22.x |
| 校验 | Zod | 3.25.x |
| 图标 | Lucide React | 0.54.x |
| 哈希 | bcryptjs | 2.4.x |
| 工具 | clsx, tailwind-merge | 2.1.x / 3.3.x |

## 项目结构

```
mini-mall/
├── prisma/
│   └── schema.prisma          # 数据库 Schema (User, Product, CartItem, Order, OrderItem)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/  # NextAuth 认证路由
│   │   │   ├── products/            # 商品 CRUD API
│   │   │   ├── cart/                # 购物车 API
│   │   │   └── orders/              # 订单 API
│   │   ├── (pages)                  # 页面路由 (home, login, register, product-detail, cart, checkout, orders)
│   │   └── layout.tsx               # 根布局
│   ├── components/                  # 可复用 UI 组件
│   ├── lib/
│   │   └── prisma.ts               # Prisma 单例客户端
│   ├── store/                       # Zustand 状态管理 (购物车等)
│   ├── types/                       # TypeScript 类型定义
│   └── index.css                    # Tailwind CSS 入口
├── tailwind.config.js               # Tailwind 配置 (已扩展 primary 色板)
├── vite.config.ts                   # Vite 构建配置
└── tsconfig.json                    # TypeScript 配置
```

## 数据库模型

- **User** — 用户 (id, name, email, password)
- **Product** — 商品 (id, name, description, price, image, category, stock, isFeatured)
- **CartItem** — 购物车项 (userId, productId, quantity, 唯一约束: userId+productId)
- **Order** — 订单 (id, userId, status, totalAmount, shippingAddress)
- **OrderItem** — 订单项 (orderId, productId, quantity, price 快照)

订单状态枚举：PENDING → CONFIRMED → SHIPPED → DELIVERED / CANCELLED

## 开发规范

- 使用 `"@/"` 路径别名指向 `src/` 根目录
- Tailwind 已自定义 `primary` 色系 (blue-600 为主色)，可使用 `.btn-primary`、`.card` 等预设组件类
- 所有 API 路由放在 `src/app/api/` 下，按资源模块划分
- 购物车状态使用 Zustand 管理
- 表单使用 React Hook Form + Zod 校验
- 密码使用 bcryptjs 哈希存储

## 常用命令

```bash
# 开发
npm run dev          # Vite 启动前端
# 注意：Next.js 需改用 next dev 运行，当前为 Vite 模板阶段

# 数据库
npx prisma generate  # 生成 Prisma Client
npx prisma db push   # 同步 Schema 到数据库
npx prisma studio    # 可视化数据库管理

# 构建 & 检查
npm run build        # 生产构建
npm run lint         # oxlint 检查
```

## 当前状态

项目已从 Vite + React 模板初始化，安装了 Next.js 全栈依赖，完成了数据库 Schema 设计和基础目录结构搭建。尚未完成：
- Next.js 架构迁移（从 Vite 模板切换到 Next.js 开发服务器）
- API 路由实现
- 前端页面和组件开发
- 环境变量配置 (.env)
