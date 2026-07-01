'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const banners = [
  {
    id: 1,
    title: '夏季特惠',
    subtitle: '精选好物低至 5 折',
    gradient: 'from-emerald-600 to-teal-500',
  },
  {
    id: 2,
    title: '新品上市',
    subtitle: '发现最新潮流单品',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    id: 3,
    title: '限时秒杀',
    subtitle: '每日整点抢购不停',
    gradient: 'from-orange-500 to-red-500',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const goTo = useCallback((index: number) => {
    setCurrent((index + banners.length) % banners.length);
  }, []);

  const prev = () => goTo(current - 1);
  const next = () => goTo(current + 1);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative overflow-hidden rounded-2xl mx-4 mt-4">
      {/* 幻灯片 */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={`min-w-full bg-gradient-to-r ${banner.gradient} aspect-[2.5/1] md:aspect-[3/1] flex items-center justify-center`}
          >
            <div className="text-center text-white px-4">
              <h2 className="text-2xl md:text-4xl font-bold mb-2">{banner.title}</h2>
              <p className="text-sm md:text-base opacity-90">{banner.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 左右箭头 */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 shadow-md transition-colors"
        aria-label="上一张"
      >
        <ChevronLeft className="w-5 h-5 text-gray-700" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 shadow-md transition-colors"
        aria-label="下一张"
      >
        <ChevronRight className="w-5 h-5 text-gray-700" />
      </button>

      {/* 指示器 */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? 'w-6 bg-white' : 'w-2 bg-white/50'
            }`}
            aria-label={`跳转到第 ${i + 1} 张`}
          />
        ))}
      </div>
    </div>
  );
}
