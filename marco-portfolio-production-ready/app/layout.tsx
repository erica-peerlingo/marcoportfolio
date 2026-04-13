import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Marco Kidwell | Portfolio',
  description:
    'Commercial growth and marketing leader with large-scale experience across streaming, broadcast, digital, live events, retail, and major brand ecosystems across Mexico, LATAM, and the US.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
