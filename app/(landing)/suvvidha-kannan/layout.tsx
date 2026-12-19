import type { Metadata, Viewport } from 'next';
import './landing.css';

// Fonts are in public/fonts; inline so their paths resolve from the page, wherever the site is hosted.
const FONTS = `@font-face{font-family:'Poppins';font-weight:400;font-display:swap;src:url('fonts/poppins-latin-400-normal.woff2') format('woff2')}@font-face{font-family:'Poppins';font-weight:500;font-display:swap;src:url('fonts/poppins-latin-500-normal.woff2') format('woff2')}@font-face{font-family:'Poppins';font-weight:600;font-display:swap;src:url('fonts/poppins-latin-600-normal.woff2') format('woff2')}@font-face{font-family:'Poppins';font-weight:700;font-display:swap;src:url('fonts/poppins-latin-700-normal.woff2') format('woff2')}@font-face{font-family:'Poppins';font-weight:800;font-display:swap;src:url('fonts/poppins-latin-800-normal.woff2') format('woff2')}@font-face{font-family:'Cormorant Garamond';font-style:italic;font-weight:500;font-display:swap;src:url('fonts/cormorant-garamond-latin-500-italic.woff2') format('woff2')}@font-face{font-family:'Cormorant Garamond';font-style:italic;font-weight:600;font-display:swap;src:url('fonts/cormorant-garamond-latin-600-italic.woff2') format('woff2')}`;

export const metadata: Metadata = {
  title: 'Suvvidha Kannan | Leadership Profile',
  description:
    'Entrepreneur. Educationist. Institution Builder. Founder & Director of Williez Education and Williez Educrew, Chairman of Williez Foundation.',
  openGraph: {
    title: 'Suvvidha Kannan | Leadership Profile',
    description: 'Entrepreneur. Educationist. Institution Builder. An Entrepreneurial Journey Since 2005.',
    type: 'profile',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#9c7a3c',
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: FONTS }} />
        {/* plain script (no framework code), so the page also works as a standalone file */}
        <script src="js/suvvidha.js" defer />
      </head>
      <body className="sk">{children}</body>
    </html>
  );
}
