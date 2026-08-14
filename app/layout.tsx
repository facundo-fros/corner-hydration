import type { Metadata, Viewport } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import './globals.css';
import { CartDrawer } from '@/components/CartDrawer';
import JsonLd from '@/components/JsonLd';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  display: 'swap',
  variable: '--font-display',
});

export const viewport: Viewport = {
  themeColor: '#0B0B0B',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.cornerhydration.com'),
  title: {
    default: 'CORNER™ | Built Between Rounds - Clinical Performance Hydration',
    template: '%s | CORNER™ Hydration',
  },
  description:
    'Science-backed clinical hydration engineered for peak physical and mental output. 1,000mg bio-available Sodium, zero sugar, Informed Sport batch certified.',
  keywords: [
    'Corner Hydration',
    'Built Between Rounds',
    'Clinical Hydration',
    'Combat Sports Electrolytes',
    'Performance Hydration',
    'Zero Sugar Electrolytes',
    'WADA Compliant Hydration',
    'Informed Sport Certified',
  ],
  authors: [{ name: 'CORNER™ Hydration Team' }],
  creator: 'CORNER™ Hydration',
  publisher: 'CORNER™ Hydration',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://www.cornerhydration.com',
    siteName: 'CORNER™ Hydration',
    title: 'CORNER™ | Built Between Rounds',
    description:
      'Science-backed clinical hydration engineered for peak physical output. 1,000mg bio-available Sodium, zero sugar, and hypotonic cellular recovery.',
    images: [
      {
        url: '/logo-corner-transparent.png',
        width: 1200,
        height: 630,
        alt: 'CORNER™ Performance Hydration Canister',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CORNER™ | Built Between Rounds',
    description:
      'Science-backed clinical hydration engineered for peak physical output. 1,000mg bio-available Sodium, zero sugar, and hypotonic recovery.',
    images: ['/logo-corner-transparent.png'],
    creator: '@cornerhydration',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} bg-[#0B0B0B] text-[#D6D6D6] overflow-x-hidden`}
    >
      <body className="font-sans bg-[#0B0B0B] text-[#D6D6D6] antialiased min-h-screen overflow-x-hidden rounded-none">
        <JsonLd />
        {children}
        <CartDrawer />
      </body>
    </html>
  );
}
