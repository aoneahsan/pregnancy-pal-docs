import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {Product} from '@site/src/components/MoreFromZaions';
import styles from '@site/src/components/MoreFromZaions/styles.module.css';
import {ECOSYSTEM, MAIN_ECOSYSTEM} from '@site/src/data/ecosystem';
import {OWNER_URL, PERSON, PROJECT_PAGE_URL, PUBLISHER} from '@site/src/data/publisher';

const TITLE = 'More from Zaions, with docs for each';
const DESCRIPTION =
  'Every other product from the makers of Pregnancy Pal, with one line on what each does and a link to its website, and to its own docs where it has them.';

/** `/ecosystem`: every other product Zaions shows, the main ones first. */
export default function Ecosystem(): ReactNode {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: TITLE,
            description: DESCRIPTION,
            publisher: PUBLISHER,
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: ECOSYSTEM.length,
              itemListElement: ECOSYSTEM.map((product, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: product.person
                  ? {'@type': 'WebSite', name: product.name, url: product.liveUrl, about: PERSON}
                  : {'@type': 'SoftwareApplication', name: product.name, url: product.liveUrl, publisher: PUBLISHER},
              })),
            },
          })}
        </script>
      </Head>
      <main className="container margin-vert--xl">
        <Heading as="h1">More from Zaions</Heading>
        <p>
          Zaions is the company behind Pregnancy Pal, founded by <Link href={OWNER_URL}>Ahsan Mahmood</Link>. These are
          its other products. Where one has docs of its own, they&rsquo;re linked beside it. Pregnancy Pal has{' '}
          <Link href={PROJECT_PAGE_URL}>a page on his site</Link> too.
        </p>
        <Heading as="h2">Apps and tools</Heading>
        <ul className={styles.list}>{MAIN_ECOSYSTEM.map((product) => <Product key={product.id} product={product} docs />)}</ul>
        <Heading as="h2">Packages and smaller projects</Heading>
        <ul className={styles.list}>
          {ECOSYSTEM.filter((product) => !product.main).map((product) => <Product key={product.id} product={product} docs />)}
        </ul>
        <p>Looking for help with your own record? <Link to="/">Go back to the docs</Link>.</p>
      </main>
    </Layout>
  );
}
