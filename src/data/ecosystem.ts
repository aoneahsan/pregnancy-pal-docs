import rows from './ecosystem.json' with {type: 'json'};

/**
 * The other products from Zaions: copied from the shared product list on 2026-12-20 (its revision 3879bbb), public
 * fields only, main products first in their set order, then by id. Each `line` is this site's own.
 */
export interface EcosystemProduct {
  id: string;
  name: string;
  /** What the button says when the name alone would mislead: a person's site is named by its address. */
  visitName?: string;
  liveUrl: string;
  docsUrl?: string;
  /** In the band on every page. The rest are on `/ecosystem` only. */
  main: boolean;
  /** A site about a person, so its structured data is never an application. */
  person?: boolean;
  line: string;
}

export const ECOSYSTEM: readonly EcosystemProduct[] = rows;
export const MAIN_ECOSYSTEM = ECOSYSTEM.filter((product) => product.main);
export const visitNameOf = (product: EcosystemProduct): string => product.visitName ?? product.name;
