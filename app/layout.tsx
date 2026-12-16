import './globals.css';
import React from 'react';
import { Navbar } from '@/components/marketing/navbar';
import { Footer } from '@/components/marketing/footer';

export const metadata = {
  metadataBase: new URL('https://ashilaweb.com'),
  title: {
    default: 'Silas — Full-stack Software Engineer',
    template: '%s — Silas',
  },
  description: 'Silas is a full-stack software engineer building performant, accessible web applications and reliable digital products.',
  keywords: ['Silas', 'Software Engineer', 'Full-stack Developer', 'Web Development', 'Next.js', 'React', 'Laravel'],
  authors: [{ name: 'Silas' }],
  creator: 'Silas',
  publisher: 'Silas',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Silas — Full-stack Software Engineer',
    description: 'A portfolio of web applications and digital products built by Silas.',
    url: 'https://ashilaweb.com',
    siteName: 'Silas',
    images: [
      {
        url: '/portfolio-card.svg',
        width: 1200,
        height: 630,
        alt: 'Silas — Full-stack Software Engineer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Silas — Full-stack Software Engineer',
    description: 'A portfolio of web applications and digital products built by Silas.',
    images: ['/portfolio-card.svg'],
  },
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
  icons: {
    icon: '/silas-mark.svg',
    shortcut: '/silas-mark.svg',
  },
};

export const viewport = {
  themeColor: '#f1f3f8',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen overflow-x-hidden bg-[#f1f3f8] font-sans antialiased text-slate-900 transition-colors duration-300">
        <div className="flex min-h-screen flex-col bg-[#f1f3f8] text-slate-900">
          <Navbar />

          <main className="flex-1 pt-[72px]">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
