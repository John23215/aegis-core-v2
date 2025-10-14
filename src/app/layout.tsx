import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NovaLink Systems - The Intelligent Discord Management Suite',
  description: 'Automation • Moderation • AI-Powered Control',
  openGraph: {
    title: 'NovaLink Systems',
    description: 'The Intelligent Discord Management Suite',
    url: 'https://novalink.systems',
    siteName: 'NovaLink Systems',
    images: [
      {
        url: '/logo.svg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
