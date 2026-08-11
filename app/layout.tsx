import type { Metadata } from 'next';
import './globals.css';
import { CartDrawer } from '@/components/CartDrawer';

export const metadata: Metadata = {
  title: 'CORNER™ | Built Between Rounds',
  description: 'Science-backed clinical hydration engineered for peak physical and mental performance. Zero sugar, optimal electrolytes, and clinical recovery.',
  keywords: [
    'Corner Hydration',
    'Built Between Rounds',
    'Clinical Hydration',
    'Electrolytes',
    'Performance Hydration',
    'Zero Sugar Energy',
  ],
  authors: [{ name: 'Corner Hydration Team' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[#0B0B0B] text-[#D6D6D6] overflow-x-hidden">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0B0B0B] text-[#D6D6D6] antialiased min-h-screen overflow-x-hidden rounded-none">
        {children}
        <CartDrawer />
      </body>
    </html>
  );
}
