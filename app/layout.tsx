import type { Metadata, Viewport } from 'next';
import type { PropsWithChildren } from 'react';
import { Inter, Caveat, Archivo } from 'next/font/google';
import MobileNav from '@/components/MobileNav';
import TailwindBreakpoints from '@/components/TailwindBreakpoints ';
import Scripts from '@/components/Scripts';
import WhatsappButton from '@/components/WhatsappButton';
import { Providers } from './providers';
import ProgressBar from 'nextjs-toploader';
import { ViewTransition } from 'react';
import './globals.css';

const interFont = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-family-inter',
});

const caveatFont = Caveat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-family-caveat',
});
const archivoFont = Archivo({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-family-archivo',
});

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      lang="pt-BR"
      className={`${interFont.variable} ${caveatFont.variable} ${archivoFont.variable} loading`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
        />
        <Scripts />
        <meta name="darkreader-lock" />
        <link
          rel="preload"
          as="image"
          href="/images/blurred-background.avif"
        />
      </head>
      <body>
        <Providers>
          <ViewTransition name="page-transition">
            {/* main content */}
            {children}
          </ViewTransition>

          <MobileNav />
          <ProgressBar />
        </Providers>

        <WhatsappButton />
        <TailwindBreakpoints />
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  title: {
    template: '%s | Iago Bruno',
    default: 'Iago Bruno | Senior Software Engineer',
  },
  description: "Iago's portfolio",
  metadataBase: new URL('https://iagobruno.dev'),
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    startupImage: '/favicon.png',
  },
  icons: {
    // icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
    icon: [
      {
        url: '/favicon.ico',
        media: '(prefers-color-scheme: light)',
        type: 'image/x-icon',
      },
      {
        url: '/favicon-dark.ico',
        media: '(prefers-color-scheme: dark)',
        type: 'image/x-icon',
      },
    ],
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Iago Bruno',
  url: 'https://iagobruno.dev',
  description:
    'Desenvolvedor de software Full-Stack com mais de 10 anos de experiência e foco em desenvolvimento Front-End, criação de produtos digitais, interfaces elegantes, desempenho e qualidade de código.',
  sameAs: [
    'https://github.com/iagobruno',
    'https://instagram.com/iagobruno.dev',
    'https://www.linkedin.com/in/iagobruno',
  ],
};
