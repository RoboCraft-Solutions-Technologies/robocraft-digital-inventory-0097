import type { Metadata } from 'next';
import './styles.css';
export const metadata: Metadata = { title: 'RoboCraft Studio | Inventory' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
