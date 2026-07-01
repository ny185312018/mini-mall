import HeroCarousel from '@/components/HeroCarousel';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';

// TODO: 替换为真实 API 调用
async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/products?featured=true`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.products || [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="max-w-7xl mx-auto w-full pb-8">
      {/* Hero 轮播 */}
      <HeroCarousel />

      {/* 精选商品 */}
      <section className="px-4 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">精选推荐</h2>
          <a href="/products" className="text-sm text-emerald-600 hover:text-emerald-700">
            查看更多 →
          </a>
        </div>
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <p>暂无商品，请先添加商品数据</p>
          </div>
        )}
      </section>

      {/* 分类入口 */}
      <section className="px-4 mt-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">商品分类</h2>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
          {[
            { name: '电子产品', icon: '💻', href: '/products?category=electronics' },
            { name: '服饰', icon: '👕', href: '/products?category=clothing' },
            { name: '家居', icon: '🏠', href: '/products?category=home' },
            { name: '图书', icon: '📚', href: '/products?category=books' },
            { name: '食品', icon: '🍎', href: '/products?category=food' },
          ].map((cat) => (
            <a
              key={cat.name}
              href={cat.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-100 hover:border-emerald-200 transition-colors"
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="text-sm text-gray-700">{cat.name}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
