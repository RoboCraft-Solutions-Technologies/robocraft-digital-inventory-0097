import { Suspense } from 'react';

async function fetchInventory() {
  const base = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
  const token = process.env.ADMIN_TOKEN ?? '';
  try {
    const res = await fetch(`${base}/api/admin/inventory`, { headers: { 'x-admin-token': token }, cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function AdminHome() {
  const items = await fetchInventory();
  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark">R</span><span>ROBOCRAFT<small>STUDIO / INTERNAL</small></span></a>
        <div className="side-label">WORKSPACE</div>
        <a className="side-link active"><span>◫</span> Overview</a>
        <div className="sidebar-bottom"><div className="avatar">TS</div><div><b>Tirth Shah</b><small>Administrator</small></div><span className="more">···</span></div>
      </aside>
      <section className="main">
        <header className="topbar"><span>Workspace <b>/</b> Overview</span></header>
        <div className="content">
          <h1>Inventory overview</h1>
          <table>
            <thead><tr><th>PRODUCT / VARIANT</th><th>SKU</th><th>ON HAND</th><th>RESERVED</th><th>AVAILABLE</th><th>STATUS</th></tr></thead>
            <tbody>
              {items.map((item: any) => (
                <tr key={item.sku}>
                  <td>{item.productName} / {item.variant}</td>
                  <td>{item.sku}</td>
                  <td>{item.onHand}</td>
                  <td>{item.reserved}</td>
                  <td>{item.available}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={6}>No inventory data</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
