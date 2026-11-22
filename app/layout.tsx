import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Boot } from '@/components/boot';
import { Nav } from '@/components/nav';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MINDOS',
  description: 'A daily operating system for judgement, memory and command.',
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = { themeColor: '#0b0b0c', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Boot>
          <main className="mx-auto min-h-dvh max-w-md px-4 pb-[4.5rem] pt-4">{children}</main>
          <Nav />
        </Boot>
      </body>
    </html>
  );
}
