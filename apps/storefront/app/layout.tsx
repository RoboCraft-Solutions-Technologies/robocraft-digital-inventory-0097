import type { Metadata } from 'next';
import './styles.css';
export const metadata: Metadata = { title: 'RoboCraft | Robotics, ready to build', description: 'Robots and electronics selected for curious builders.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
