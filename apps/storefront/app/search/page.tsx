import { Suspense } from 'react';
import { SearchView } from '../components/search/search-view';
import { Skeleton } from '../components/ui/states';

export const metadata = { title: 'Search' };

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="shell-text section-space"><Skeleton className="h-14 w-1/2" /></div>}>
      <SearchView />
    </Suspense>
  );
}
