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
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
