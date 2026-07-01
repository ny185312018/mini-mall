import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">购物指南</h3>
            <ul className="space-y-2 text-gray-500">
              <li><Link href="#" className="hover:text-emerald-600">新手教程</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">购物流程</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">商品评价</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">售后服务</h3>
            <ul className="space-y-2 text-gray-500">
              <li><Link href="#" className="hover:text-emerald-600">退换货政策</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">退款说明</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">投诉建议</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">关于我们</h3>
            <ul className="space-y-2 text-gray-500">
              <li><Link href="#" className="hover:text-emerald-600">公司介绍</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">联系我们</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">加入我们</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">关注我们</h3>
            <ul className="space-y-2 text-gray-500">
              <li>微信公众号</li>
              <li>官方微博</li>
              <li>小红书</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Mini Mall. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
