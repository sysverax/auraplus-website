import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';
import './globals.css';

const display = localFont({ src: './fonts/red-hat-display.woff2', weight: '300 900', variable: '--font-display' });
const text = localFont({ src: './fonts/red-hat-text.woff2', weight: '300 700', variable: '--font-text' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Aura+ | Branding and advertising studio, Jaffna', template: '%s | Aura+' },
  description: 'Aura+ is a branding and advertising studio in Jaffna, Sri Lanka. Branding, advertising, video and design, from first idea to final cut.',
  openGraph: { type: 'website', siteName: site.name },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#000000' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
