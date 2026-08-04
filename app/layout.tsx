import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CORNER | Clean Hydration & Endless Energy',
  description: 'Zero sugar, 100% natural fruit electrolytes, green coffee bean caffeine and nootropics. Request your free trial pack and unlock pre-launch access.',
  keywords: [
    'energy drink',
    'hydration drink',
    'electrolytes',
    'nootropics',
    'organic caffeine',
    'clean energy',
    'pre-launch samples',
    'zero sugar energy',
  ],
  authors: [{ name: 'Corner Hydration Team' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="apple-mobile-web-app-title" content="Corner Hydration" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

