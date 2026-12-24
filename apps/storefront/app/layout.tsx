import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = {
  title: 'RoboCraft | Robotics, ready to build',
  description: 'Robotics kits and components for curious builders.',
  icons: {
    icon: [
      { url: '/brand/favicon-on-light.png', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/brand/favicon-on-dark.png', type: 'image/png', media: '(prefers-color-scheme: dark)' },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
