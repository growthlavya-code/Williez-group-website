import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Williez Group | Enterprise with purpose',
  description:
    'Williez Group builds enterprises across education, business, heritage and social impact since 2005.',
  openGraph: {
    title: 'Williez Group | Enterprise with purpose',
    description:
      'Williez Group builds enterprises across education, business, heritage and social impact since 2005.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1a1a1a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
