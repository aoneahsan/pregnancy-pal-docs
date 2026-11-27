/**
 * Redirects for the retired tag pages (pregnancy-pal-docs#1, SA-P32), in one list `plugins/seo-contract.ts`
 * re-checks after every build. The docs used tags only to file the developer and white-label pages, which the
 * sidebar already groups; each tag page was a thin list of the same links.
 */

/** One redirect, in the shape `@docusaurus/plugin-client-redirects` takes. */
export interface Redirect {
  readonly to: string;
  readonly from: string[];
}

/**
 * Every redirect this file owns.
 *
 * @param _siteDir - the site root; the shared contract passes it, and this list needs no files from it
 * @returns the tag-page redirects
 */
export function seoRedirects(_siteDir: string): Redirect[] {
  const whiteLabel = ['white-label', 'faq', 'licence', 'buyout', 'organizations', 'setup', 'domain', 'updates', 'renewal', 'verify'];
  return [
    {to: '/docs/intro', from: ['/docs/tags']},
    {to: '/docs/developers', from: ['/docs/tags/developers']},
    {to: '/docs/white-label', from: whiteLabel.map((tag) => `/docs/tags/${tag}`)},
  ];
}
