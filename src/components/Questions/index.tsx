import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import sets from '@site/src/data/questions.json';

interface Question {
  q: string;
  a: string;
  to?: string;
  href?: string;
  link?: string;
}

/**
 * One list of questions, shown on the page and given to search engines in the same words (`src/data/questions.json`).
 * Use it once per page: a page has one FAQPage.
 */
export default function Questions({set}: {set: keyof typeof sets}): ReactNode {
  const questions: readonly Question[] = sets[set];
  return (
    <>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: questions.map(({q, a}) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}})),
          })}
        </script>
      </Head>
      {questions.map(({q, a, to, href, link}) => (
        <section key={q}>
          <Heading as="h3">{q}</Heading>
          <p>{a}</p>
          {link ? <p><Link to={to ?? href}>{link}</Link></p> : null}
        </section>
      ))}
    </>
  );
}
