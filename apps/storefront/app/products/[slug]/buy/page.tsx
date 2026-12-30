import { notFound } from 'next/navigation';
import { BuyView } from '../../../components/product/buy-view';
import { products } from '../../../data/catalogue';

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return { title: product ? `Buy ${product.name}` : 'Buy' };
}

export default async function BuyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return <BuyView product={product} />;
}
