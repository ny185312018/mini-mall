import Link from 'next/link';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        {/* 第一行：Logo + 搜索 + 功能按钮 */}
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl font-bold text-emerald-600">Mini Mall</span>
          </Link>

          {/* 搜索框 */}
          <div className="flex-1 max-w-xl hidden sm:block">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索商品..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* 功能按钮 */}
          <div className="flex items-center gap-2">
            <Link href="/cart" className="relative p-2 text-gray-600 hover:text-emerald-600 transition-colors">
              <ShoppingCart className="w-5 h-5" />
            </Link>
            <Link href="/login" className="p-2 text-gray-600 hover:text-emerald-600 transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <button className="sm:hidden p-2 text-gray-600">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 第二行：分类导航（仅桌面端显示） */}
        <div className="hidden sm:flex items-center gap-6 pb-3 text-sm text-gray-600">
          <Link href="/" className="hover:text-emerald-600 transition-colors">首页</Link>
          <Link href="/products?category=electronics" className="hover:text-emerald-600 transition-colors">电子产品</Link>
          <Link href="/products?category=clothing" className="hover:text-emerald-600 transition-colors">服饰</Link>
          <Link href="/products?category=home" className="hover:text-emerald-600 transition-colors">家居</Link>
          <Link href="/products?category=books" className="hover:text-emerald-600 transition-colors">图书</Link>
          <Link href="/products?category=food" className="hover:text-emerald-600 transition-colors">食品</Link>
        </div>
      </div>
    </nav>
  );
}
