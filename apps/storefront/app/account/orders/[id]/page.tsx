import { OrderTrackingView } from '../../../components/account/order-tracking-view';

export const metadata = { title: 'Order tracking' };

export default async function OrderTrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderTrackingView id={id} />;
}
