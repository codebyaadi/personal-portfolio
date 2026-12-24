import type { Metadata, Viewport } from 'next';
import { Sora } from 'next/font/google';
import Script from 'next/script';

import { Nav } from '@/components/site/nav';
import { ThemeScript } from '@/components/theme-script';
import { personal, socials } from '@/constants';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});

const title = `${personal.name} — ${personal.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(personal.url),
  title: { default: title, template: `%s · ${personal.name}` },
  description: personal.description,
  applicationName: `${personal.name} — Portfolio`,
  category: 'technology',
  manifest: '/manifest.webmanifest',
  alternates: { canonical: '/' },
  keywords: [
    'Aditya Rajbhar',
    'codebyaadi',
    'AI systems engineer',
    'AI engineer',
    'AI agents',
    'MCP server',
    'Model Context Protocol',
    'LLM evals',
    'RAG',
    'event-driven systems',
    'distributed systems',
    'TypeScript',
    'Python',
    'Go',
    'Rust',
    'India',
  ],
  authors: [{ name: personal.name, url: personal.url }],
  creator: personal.name,
  publisher: personal.name,
  formatDetection: { email: false, telephone: false, address: false },
  openGraph: {
    type: 'profile',
    firstName: 'Aditya',
    lastName: 'Rajbhar',
    username: personal.username,
    locale: 'en_IN',
    url: personal.url,
    siteName: `${personal.name} — Portfolio`,
    title,
    description: personal.description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: personal.description,
    creator: '@codebyaadi',
    site: '@codebyaadi',
  },
  appleWebApp: {
    capable: true,
    title: personal.name,
    statusBarStyle: 'black-translucent',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#121014' },
    { media: '(prefers-color-scheme: light)', color: '#f5f5f8' },
  ],
  colorScheme: 'light dark',
};

const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en' className={sora.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
        {socials.map((s) => (
          <link key={s.name} rel='me' href={s.url} />
        ))}
      </head>
      <body className='min-h-dvh antialiased'>
        <a
          href='#main-content'
          className='focus:bg-primary focus:text-on-primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold'
        >
          Skip to content
        </a>
        <Nav />
        {children}
        {umamiWebsiteId ? (
          <Script
            src='https://cloud.umami.is/script.js'
            data-website-id={umamiWebsiteId}
            strategy='afterInteractive'
          />
        ) : null}
      </body>
    </html>
  );
}
