import type { Metadata } from 'next';
import './styles.css';
import { SiteHeader, SiteFooter } from './components/site-chrome';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'RoboCraft | Robotics, ready to build',
  description: 'Robotics kits and components for curious builders',
  keywords: ['robotics', 'kits', 'components', 'builder', 'DIY'],
  openGraph: {
    title: 'RoboCraft | Robotics, ready to build',
    description: 'Robotics kits and components for curious builders',
    images: [
      {
        url: '/brand/robocraft-light.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RoboCraft | Robotics, ready to build',
    description: 'Robotics kits and components for curious builders',
    images: ['/brand/robocraft-light.png'],
    creator: '@robocraft',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

export const notFound = () => <h1>Not Found</h1>;