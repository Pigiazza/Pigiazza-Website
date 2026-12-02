import type { Metadata } from 'next';
import { Anton, Inter } from 'next/font/google';
import './globals.css';
import { LangProvider } from '@/lib/i18n';
import { buildJsonLd } from '@/lib/jsonld';
import { CONSENT_KEY } from '@/lib/consent';
import { CookieBanner } from '@/components/CookieBanner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton' });

const title = 'Pigiazza — Minecraft Mod, Plugin, Addon & Porting Commissions';
const description =
  'Custom Minecraft mods, plugins, addons and version ports on commission via Fiverr. Clear packages from $15, 5-star reviews.';

const GTAG_ID = 'GTM-PGWNV5LX';

// Runs before the Google tag: everything denied by default, then the saved choice (if any).
const CONSENT_BOOT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(localStorage.getItem('${CONSENT_KEY}')==='granted')gtag('consent','update',{analytics_storage:'granted'});}catch(e){}
gtag('js',new Date());`;

export const viewport = { themeColor: '#000000' };

export const metadata: Metadata = {
  metadataBase: new URL('https://pigiazza.com'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://pigiazza.com/',
    title,
    description,
    images: ['/projects/create-raw.webp'],
  },
  twitter: { card: 'summary' },
  icons: { icon: '/profile-icon.png', apple: '/profile-icon.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable}`} suppressHydrationWarning>
      <head>
        {/* Google tag (Analytics), right after <head> as Google asks. Consent Mode:
            nothing is stored until the visitor accepts in the cookie banner. */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_BOOT }} />
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTAG_ID}`} />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script defer data-domain="pigiazza.com" src="https://plausible.io/js/script.js" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }} />
      </head>
      <body>
        <LangProvider>
          {children}
          <CookieBanner />
        </LangProvider>
      </body>
    </html>
  );
}
