import { Suspense } from 'react';
import { ConfirmationView } from '../../components/bag/confirmation-view';
import { Skeleton } from '../../components/ui/states';

export const metadata = { title: 'Order confirmed' };

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="shell-text section-space"><Skeleton className="h-14 w-1/2" /></div>}>
      <ConfirmationView />
    </Suspense>
  );
}
