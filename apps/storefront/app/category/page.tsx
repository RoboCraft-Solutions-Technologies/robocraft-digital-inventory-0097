import { Suspense } from 'react';
import { CategoryView } from '../components/product/category-view';
import { Skeleton } from '../components/ui/states';

export const metadata = {
  title: 'All products',
  description: 'Explore RoboCraft robotics kits, electronics, and components.',
};

export default function CategoryPage() {
  return (
    <Suspense fallback={<div className="shell-text section-space"><Skeleton className="h-16 w-2/3" /></div>}>
      <CategoryView />
    </Suspense>
  );
}
