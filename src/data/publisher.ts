import {platformHref} from './platforms.ts';

/**
 * Who publishes these docs and what they're about, on every page. The person and the company are copied, all fields
 * at once, from the record every Zaions site shares (its 2026-11-27 revision), so each site names the same author.
 */
export const OWNER_URL = 'https://aoneahsan.com';
/** Pregnancy Pal on its maker's own site. Answered 200 on 2026-12-20. */
export const PROJECT_PAGE_URL = `${OWNER_URL}/projects/com.aoneahsan.pregnancypal`;
/** The app's plans, as its plans page showed them on 2026-12-20. The plans page is the source. */
export const PLANS = [
  {name: 'Free', price: '0.00'},
  {name: 'Plus', price: '3.99'},
  {name: 'Family', price: '6.99'},
] as const;

const APP_URL = platformHref('web');
export const APP_ID = `${APP_URL}/#app`;
export const PERSON = {'@id': 'https://aoneahsan.com/#person'};
export const PUBLISHER = {'@id': 'https://zaions.com/#organization'};

/** The person, the company, this site and the app it explains, linked to each other by `@id`. */
export const publisherGraph = (siteUrl: string): object => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person', ...PERSON, name: 'Ahsan Mahmood',
      alternateName: ['Ahsan', 'aoneahsan', 'a1ahsan', 'A1 Ahsan', 'AOne Ahsan'],
      url: OWNER_URL, jobTitle: 'Founder and developer, Zaions', worksFor: PUBLISHER,
      sameAs: [
        'https://aoneahsan.com', 'https://zaions.com', 'https://github.com/aoneahsan', 'https://www.linkedin.com/in/aoneahsan',
        'https://www.npmjs.com/~aoneahsan', 'https://www.upwork.com/freelancers/aoneahsan', 'https://orcid.org/0009-0006-2311-8687',
      ],
    },
    {
      '@type': 'Organization', ...PUBLISHER, name: 'Zaions', alternateName: ['Zaions products', 'Zaions projects'],
      url: 'https://zaions.com', logo: 'https://zaions.com/assets/logos/zaions-mark.png', founder: PERSON,
      sameAs: ['https://zaions.com', 'https://github.com/aoneahsan'],
    },
    {
      '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Pregnancy Pal Docs', url: `${siteUrl}/`, inLanguage: 'en-US',
      publisher: PUBLISHER, author: PERSON, about: {'@id': APP_ID},
    },
    {
      '@type': 'SoftwareApplication', '@id': APP_ID, name: 'Pregnancy Pal', url: `${APP_URL}/`,
      description: 'One record for before, during and after pregnancy, for you and your partner.',
      applicationCategory: 'HealthApplication', operatingSystem: 'Web, Android', author: PERSON, publisher: PUBLISHER,
      softwareHelp: {'@type': 'CreativeWork', url: `${siteUrl}/`},
      sameAs: [platformHref('android'), PROJECT_PAGE_URL],
      offers: PLANS.map((plan) => ({'@type': 'Offer', name: plan.name, price: plan.price, priceCurrency: 'USD', url: `${APP_URL}/pricing`})),
    },
  ],
});
