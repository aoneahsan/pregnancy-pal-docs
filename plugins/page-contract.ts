/**
 * What every built page of these docs owes a reader and a search engine beyond its tags, read from the HTML GitHub
 * Pages will serve: the publisher data, the questions, the other Zaions products, and which links are followed.
 * `seo-contract.ts` runs it on each page.
 */
import {MAIN_ECOSYSTEM, ECOSYSTEM, type EcosystemProduct} from '../src/data/ecosystem.ts';
import {PERSON, PLANS, PROJECT_PAGE_URL, PUBLISHER} from '../src/data/publisher.ts';

export const TITLE_LIMIT = 70;
const HOME_WORDS = 500;
/** Our own hosts, whose links are always followed. Everyone else's are `nofollow`. */
const OWN_HOST = /(^|\.)(aoneahsan\.com|zaions\.com|trizlink\.com|lifewellapp\.com|playrentparty\.com|nativeupdate\.com|emporacommerce\.com)$/;
/** Our accounts and listings on other people's hosts. The last is the host the Pregnancy Pal API answers on. */
const OWN_PAGES = [
  'https://github.com/aoneahsan', 'https://www.linkedin.com/in/aoneahsan', 'https://www.npmjs.com/~aoneahsan',
  'https://play.google.com/store/apps/details?id=com.aoneahsan.pregnancypal', 'https://glmjdzqcparrcykstllr.supabase.co/',
];
/** Fields of the product list that never leave it. */
const PRIVATE_FIELDS = /"(?:brandKit|whatIs|mainOrder|showcase)"|brandKit:|whatIs:/;

type Node = Record<string, unknown>;

const ENTITIES: Record<string, string> = {amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'", '#39': "'", rsquo: '’', nbsp: ' '};
const decode = (text: string): string => text.replace(/&(#?\w+);/g, (whole, name: string) => ENTITIES[name] ?? whole);

/** The words a reader gets: no tags, scripts or styles. */
export const visibleText = (html: string): string =>
  decode(html.replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')).trim();

/** The same words with no spaces, so a tag in the middle of a sentence can't hide a match. */
const squash = (text: string): string => text.replace(/\s+/g, '');

const attribute = (tag: string, name: string): string => {
  const match = new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`).exec(tag);
  return decode(match?.[1] ?? match?.[2] ?? match?.[3] ?? '');
};

/** The one title a page has. */
export const titleOf = (html: string): string => decode(/<title[^>]*>([^<]*)/.exec(html)?.[1] ?? '');

/** The description a page has. */
export const descriptionOf = (html: string): string => {
  const tag = /<meta[^>]+name=["']?description["']?[^>]*>/.exec(html)?.[0] ?? '';
  return attribute(tag, 'content');
};

function jsonLd(html: string): Node[] {
  return [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].flatMap(([, json = '']) => {
    try {
      const block = JSON.parse(json) as Node;
      return Array.isArray(block['@graph']) ? (block['@graph'] as Node[]) : [block];
    } catch {
      return []; // Reported by pageProblems.
    }
  });
}

function publisherProblems(nodes: readonly Node[]): string[] {
  const problems: string[] = [];
  const one = (type: string): Node | undefined => {
    const found = nodes.filter((node) => node['@type'] === type);
    if (found.length !== 1) problems.push(`${found.length} ${type} nodes, not 1`);
    return found[0];
  };
  const person = one('Person');
  const company = one('Organization');
  one('WebSite');
  const app = one('SoftwareApplication');
  if (person && (person['@id'] !== PERSON['@id'] || !Array.isArray(person.sameAs))) problems.push('the Person is not the shared record');
  if (company && company['@id'] !== PUBLISHER['@id']) problems.push('the Organization is not the shared record');
  const offers = (app?.offers ?? []) as Node[];
  const prices = offers.map((offer) => `${String(offer.name)} ${String(offer.price)}`).join(', ');
  const wanted = PLANS.map((plan) => `${plan.name} ${plan.price}`).join(', ');
  if (app && prices !== wanted) problems.push(`the app's offers are "${prices}", not "${wanted}"`);
  return problems;
}

/** Every question and answer given to a search engine is on the page, word for word. */
function questionProblems(nodes: readonly Node[], text: string): string[] {
  const pages = nodes.filter((node) => node['@type'] === 'FAQPage');
  const problems = pages.length > 1 ? [`${pages.length} FAQPage blocks`] : [];
  const seen = squash(text);
  for (const question of pages.flatMap((page) => page.mainEntity as Node[])) {
    const answer = (question.acceptedAnswer as Node).text as string;
    if (!seen.includes(squash(question.name as string)) || !seen.includes(squash(answer))) problems.push(`"${String(question.name)}" is in the FAQPage and not on the page`);
  }
  return problems;
}

function linkProblems(html: string, siteUrl: string): string[] {
  const problems: string[] = [];
  // An inline script may hold markup of its own; it's not a link until it runs.
  for (const [tag] of html.replace(/<script\b[\s\S]*?<\/script>/g, '').matchAll(/<a\s[^>]*>/g)) {
    const href = attribute(tag, 'href');
    if (!/^https?:/.test(href) || href.startsWith(siteUrl)) continue;
    const own = OWN_HOST.test(new URL(href).hostname) || OWN_PAGES.some((page) => href.startsWith(page)) || ECOSYSTEM.some((product) => product.liveUrl === href || product.docsUrl === href);
    const followed = !/\b(nofollow|sponsored|ugc)\b/.test(attribute(tag, 'rel'));
    if (own && !followed) problems.push(`${href} is ours and not followed`);
    if (!own && followed) problems.push(`${href} is someone else's and has no nofollow`);
  }
  return problems;
}

/** A product list on a page: each product's name, line and link, and Pregnancy Pal never in its own list. */
function listProblems(html: string, products: readonly EcosystemProduct[], where: string): string[] {
  const text = squash(visibleText(html));
  const problems = products
    .filter((product) => !text.includes(squash(product.line)) || !html.includes(product.liveUrl))
    .map((product) => `${product.name} is missing from ${where}`);
  if (/Visit Pregnancy Pal/.test(visibleText(html))) problems.push(`${where} lists Pregnancy Pal itself`);
  return problems;
}

/** Runs every check on one page. */
export function contentProblems(html: string, file: string, siteUrl: string): string[] {
  const problems: string[] = [];
  const nodes = jsonLd(html);
  const text = visibleText(html);
  const title = titleOf(html);
  if (title.length > TITLE_LIMIT) problems.push(`title is ${title.length} characters, over ${TITLE_LIMIT}`);
  const headings = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (headings !== 1) problems.push(`${headings} h1 headings`);
  problems.push(...publisherProblems(nodes), ...questionProblems(nodes, text), ...linkProblems(html, siteUrl));
  if (PRIVATE_FIELDS.test(html)) problems.push('a private field of the product list is in the page');

  const band = /<section[^>]*\sid=["']?more-from-zaions["']?[\s\S]*?<\/section>/.exec(html);
  const footerAt = html.search(/<footer[^>]*theme-layout-footer/);
  if (file === 'ecosystem/index.html') {
    if (band) problems.push('/ecosystem repeats the product band');
    problems.push(...listProblems(/<main[\s\S]*<\/main>/.exec(html)?.[0] ?? '', ECOSYSTEM, '/ecosystem'));
  } else if (!band) {
    problems.push('no product band');
  } else {
    if (band.index > footerAt) problems.push('the product band is not before the footer');
    if (/^<section[^>]*\s(hidden|aria-hidden|style)\b/.test(band[0])) problems.push('the product band is hidden');
    problems.push(...listProblems(band[0], MAIN_ECOSYSTEM, 'the product band'));
  }
  if (!html.slice(footerAt).includes(PROJECT_PAGE_URL)) problems.push('the footer does not link the project page');

  if (file === 'index.html') {
    const words = visibleText(/<main[\s\S]*<\/main>/.exec(html)?.[0] ?? '').split(' ').length;
    if (words < HOME_WORDS) problems.push(`the home page has ${words} words, under ${HOME_WORDS}`);
    if (!nodes.some((node) => node['@type'] === 'FAQPage')) problems.push('the home page has no FAQPage');
  }
  return problems.map((problem) => `${file}: ${problem}`);
}
