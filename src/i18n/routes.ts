export const languages = ['nl', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'nl';

/** Every page exists in both languages; slugs are translated. */
export const routes = {
  home: { nl: '/', en: '/en/' },
  how: { nl: '/hoe-het-werkt/', en: '/en/how-it-works/' },
  buy: { nl: '/wat-wij-kopen/', en: '/en/what-we-buy/' },
  about: { nl: '/over-ons/', en: '/en/about-us/' },
  faq: { nl: '/veelgestelde-vragen/', en: '/en/faq/' },
  sell: { nl: '/woning-aanbieden/', en: '/en/sell-your-property/' },
  thanks: { nl: '/bedankt/', en: '/en/thank-you/' },
  privacy: { nl: '/privacy/', en: '/en/privacy/' },
  imprint: { nl: '/colofon/', en: '/en/legal-notice/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

export const path = (key: RouteKey, lang: Lang) => routes[key][lang];
export const otherLang = (lang: Lang): Lang => (lang === 'nl' ? 'en' : 'nl');
