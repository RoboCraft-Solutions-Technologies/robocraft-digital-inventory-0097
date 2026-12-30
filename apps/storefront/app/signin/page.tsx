import { Suspense } from 'react';
import { SignInView } from '../components/account/signin-view';
import { Skeleton } from '../components/ui/states';

export const metadata = { title: 'Sign in' };

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="shell-text section-space"><Skeleton className="h-14 w-1/2" /></div>}>
      <SignInView />
    </Suspense>
  );
}
