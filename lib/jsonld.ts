import en from '@/messages/en';
import { FIVERR_PROFILE, services } from './services';
import { EMAIL, socials } from './socials';

const SITE = 'https://pigiazza.com/';

export function buildJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}#website`,
        url: SITE,
        name: 'Pigiazza',
        description: 'Custom Minecraft mods, plugins, addons and version ports made to order.',
        inLanguage: ['en', 'it', 'es', 'fr', 'de'],
        publisher: { '@id': `${SITE}#person` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE}#person`,
        name: 'Tommaso',
        alternateName: 'Pigiazza',
        jobTitle: 'Minecraft Developer',
        url: SITE,
        image: `${SITE}profile-icon.png`,
        email: EMAIL,
        knowsAbout: ['Minecraft modding', 'Fabric', 'Forge', 'NeoForge', 'Paper plugins', 'Java', 'Game development'],
        sameAs: socials.map((s) => s.href),
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE}#service`,
        name: 'Pigiazza — Minecraft commissions',
        description:
          'Custom Minecraft mods, plugins and addons, plus ports of existing mods to the version or loader you need. Ordered through Fiverr with clear packages.',
        url: SITE,
        logo: `${SITE}icon-512.png`,
        image: `${SITE}og.png`,
        priceRange: '$15–$60',
        provider: { '@id': `${SITE}#person` },
        areaServed: 'Worldwide',
        email: EMAIL,
        sameAs: FIVERR_PROFILE,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Minecraft development packages',
          itemListElement: services.map((s) => ({
            '@type': 'AggregateOffer',
            priceCurrency: 'USD',
            lowPrice: s.packages[0].priceUsd,
            highPrice: s.packages[2].priceUsd,
            offerCount: s.packages.length,
            url: s.gigUrl,
            itemOffered: { '@type': 'Service', name: `Minecraft ${en.services.items[s.id].title}` },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE}#faq`,
        mainEntity: en.faq.items.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}
