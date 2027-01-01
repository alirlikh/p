import type { Metadata } from 'next';
import { Raleway } from 'next/font/google';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import getSiteSeo from '@/data/server/getSiteSeo';
import { Toaster } from '@/components/materials/feedback/Toast';
import LenisProvider from '@/components/materials/lenis/LenisProvider';
import CursorFollower from '@/components/materials/cursor/CursorFollower';
import ScrollProgressBar from '@/components/materials/feedback/ScrollProgressBar';
import SiteEntrance from '@/components/materials/entrance/SiteEntrance';
import './globals.css';

// Runs before first paint: shows the entrance stage on every full page load and route,
// except for reduced-motion users. The timeout is a safety net so the page can never stay
// covered if hydration or the entrance script fails.
const entranceScript = `(function(){try{var d=document.documentElement;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.dataset.entrance='pending';setTimeout(function(){if(d.dataset.entrance)d.removeAttribute('data-entrance')},3500)}catch(e){}})();`;

// Runs before first paint: applies the saved theme or the system preference as a `.dark` class,
// so the user never sees a flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})();`;

const ralewaySans = Raleway({
  variable: '--font-raleway-sans',
  subsets: ['latin'],
});

export async function generateMetadata(): Promise<Metadata> {
  const { title, description, keywords } = await getSiteSeo();
  const metaTitle = title || `${SITE_NAME} | Frontend Developer`;
  const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
      default: metaTitle,
      template: `%s | ${SITE_NAME}`,
    },
    description,
    keywords,
    alternates: {
      languages: {
        'fa-IR': '/',
        en: '/',
      },
    },
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    openGraph: {
      title: metaTitle,
      description,
      url: SITE_URL,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
      alternateLocale: ['fa_IR'],
      images: [{ url: '/images/avatar.jpg', alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description,
      images: ['/images/avatar.jpg'],
    },

    other: {
      'app-version': 'v1.5.0',
    },
  };

  const appEnvironment = process.env.APP_ENV ?? process.env.NODE_ENV;
  if (appEnvironment !== 'production') {
    metadata.robots = {
      follow: false,
      index: false,
    };
  }

  return metadata;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${ralewaySans.variable}  antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: entranceScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ScrollProgressBar />
        <LenisProvider>
          <CursorFollower />
          <SiteEntrance />
          {children}
        </LenisProvider>
        <Toaster />
      </body>
    </html>
  );
}
