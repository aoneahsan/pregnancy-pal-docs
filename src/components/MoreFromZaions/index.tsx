import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {MAIN_ECOSYSTEM, visitNameOf, type EcosystemProduct} from '@site/src/data/ecosystem';
import styles from './styles.module.css';

/** One product: its name, this site's line about it, and the way to its site. `docs` adds its docs. */
export function Product({product, docs}: {product: EcosystemProduct; docs?: boolean}): ReactNode {
  return (
    <li className={styles.item}>
      <Heading as="h3" className={styles.name}>{product.name}</Heading>
      <p className={styles.line}>{product.line}</p>
      <span className={styles.links}>
        <Link href={product.liveUrl}>Visit {visitNameOf(product)}</Link>
        {docs && product.docsUrl ? <Link href={product.docsUrl}>{product.name} docs</Link> : null}
      </span>
    </li>
  );
}

/** The band before the footer on every page: the main products, in two rows that scroll sideways. */
export default function MoreFromZaions(): ReactNode {
  return (
    <section className={styles.band} id="more-from-zaions" aria-labelledby="eco-h">
      <div className={styles.inner}>
        <Heading as="h2" id="eco-h" className={styles.title}>More from Zaions</Heading>
        <p className={styles.lead}>The people who make Pregnancy Pal make these too.</p>
        {/* Focusable, so the arrow keys can scroll it. */}
        <ul className={styles.rail} tabIndex={0} aria-label="Other products from Zaions">
          {MAIN_ECOSYSTEM.map((product) => <Product key={product.id} product={product} />)}
        </ul>
        <p className={styles.all}><Link to="/ecosystem">See all products from Zaions</Link></p>
      </div>
    </section>
  );
}
