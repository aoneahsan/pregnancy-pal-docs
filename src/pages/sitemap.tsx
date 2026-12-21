import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import docs from './doc-list.json';

export default function DocsSitemap(): ReactNode {
  return (
    <Layout title="Every page in the docs" description="Every page in the Pregnancy Pal docs in one list, from signing in and your record to plans, developers and white-label, each with a line on what it covers.">
      <main className="container margin-vert--xl">
        <h1>Every page in the docs</h1>
        <p>Every page in the Pregnancy Pal docs, in one list. The same list for machines is at <a href="/sitemap.xml">/sitemap.xml</a>.</p>
        <ul>
          {docs.map((doc) => (
            <li key={doc.to}>
              <Link to={doc.to}>{doc.title}</Link>: {doc.description}
            </li>
          ))}
          <li><Link to="/apps">Get Pregnancy Pal</Link>: the web app, the Android app and these docs.</li>
          <li><Link to="/feed">What’s new in the docs</Link>: which pages changed, and when.</li>
          <li><Link to="/ecosystem">More from Zaions</Link>: the other products from the people who make Pregnancy Pal.</li>
          <li><Link to="/about-developer">About the developer</Link>: who builds Pregnancy Pal, and the dates it got here.</li>
        </ul>
      </main>
    </Layout>
  );
}
