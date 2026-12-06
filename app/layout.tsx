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
  'Custom Minecraft mods, plugins, addons and version ports made to order by Pigiazza. Fabric, Forge, NeoForge and Paper, plus addons for mods like Create. Packages from $15 on Fiverr, 5.0-star reviews, delivery from 3 hours.';

const GTAG_ID = 'GTM-PGWNV5LX';

// Runs before the Google tag: everything denied by default, then the saved choice (if any).
const CONSENT_BOOT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(localStorage.getItem('${CONSENT_KEY}')==='granted')gtag('consent','update',{analytics_storage:'granted'});}catch(e){}
gtag('js',new Date());`;

export const viewport = { themeColor: '#000000', colorScheme: 'dark' as const };

const ogImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'Pigiazza: custom Minecraft mods, plugins, addons and ports. 5.0 stars on Fiverr, from $15.',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://pigiazza.com'),
  title,
  description,
  applicationName: 'Pigiazza',
  authors: [{ name: 'Tommaso (Pigiazza)', url: 'https://pigiazza.com' }],
  creator: 'Pigiazza',
  publisher: 'Pigiazza',
  keywords: [
    'Minecraft mod commission',
    'custom Minecraft mod',
    'Minecraft plugin developer',
    'Spigot plugin',
    'Paper plugin',
    'Create addon',
    'Fabric mod',
    'Forge mod',
    'NeoForge mod',
    'Minecraft mod port',
    'Fabric to Forge port',
    'Minecraft developer for hire',
    'Fiverr Minecraft',
  ],
  category: 'technology',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    url: 'https://pigiazza.com/',
    siteName: 'Pigiazza',
    locale: 'en_US',
    title,
    description,
    images: [ogImage],
  },
  twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  formatDetection: { email: false, telephone: false, address: false },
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
