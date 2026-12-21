import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import docs from './doc-list.json';

export default function DocsFeed(): ReactNode {
  return (
    <Layout title="What’s new in the docs" description="The Pregnancy Pal docs as a feed you can follow in any reader: one entry for each page, with what the page covers and the day it last changed.">
      <main className="container margin-vert--xl">
        <h1>What’s new in the docs</h1>
        <p>
          On December 20, 2026 the guides to the record, the plans, the help pages, nine of the pages on coming from
          another app and four of the white-label pages were rewritten with more detail, and the home page got its first
          steps and questions. The Developers section was added on November 21, 2026, and the white-label section on
          November 13, 2026. Feed readers can follow <a href="/feed.xml">/feed.xml</a>.
        </p>
        <ul>
          {docs.map((doc) => (
            <li key={doc.to}>
              <Link to={doc.to}>{doc.title}</Link>: {doc.description}
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
