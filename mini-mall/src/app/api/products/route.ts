import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const featured = searchParams.get('featured');
  const category = searchParams.get('category');

  try {
    const where: Record<string, unknown> = {};

    if (featured === 'true') {
      where.isFeatured = true;
    }

    if (category) {
      where.category = category;
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ products });
  } catch {
    return NextResponse.json(
      { error: '获取商品列表失败' },
      { status: 500 }
    );
  }
}
