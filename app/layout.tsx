import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://triva-ai.in'),
  title: 'TRIVA AI — See. Think. Act.',
  description:
    'TRIVA AI is building a JARVIS-inspired robotic assistant designed to see, think, communicate, and act in the physical world.',
  openGraph: {
    title: 'TRIVA AI — See. Think. Act.',
    description:
      'Intelligence is about to step into the real world. See. Think. Act.',
    url: 'https://triva-ai.in',
    siteName: 'TRIVA AI',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'TRIVA AI — Intelligence is about to step into the real world.',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TRIVA AI — See. Think. Act.',
    description:
      'Intelligence is about to step into the real world. See. Think. Act.',
    images: ['/og.png'],
  },
  icons: {
    icon: [
      {
        url: '/triva-ai-logo-square-light.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/triva-ai-logo-square-dark.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
  },
};

const themeScript = `
  (() => {
    const saved = localStorage.getItem('triva-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
