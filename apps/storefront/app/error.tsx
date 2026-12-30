'use client';

import { ErrorState } from './components/ui/states';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorState body="An unexpected error occurred while loading this page." onRetry={reset} />;
}
