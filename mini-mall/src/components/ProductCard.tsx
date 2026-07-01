import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="card group">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <ShoppingCart className="w-12 h-12" />
            </div>
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-medium text-gray-800 truncate group-hover:text-emerald-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-gray-400 mt-1">{product.category}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-emerald-600">
            ¥{product.price.toFixed(2)}
          </span>
          <span className="text-xs text-gray-400">
            {product.stock > 0 ? `${product.stock} 库存` : '已售罄'}
          </span>
        </div>
      </div>
    </div>
  );
}
