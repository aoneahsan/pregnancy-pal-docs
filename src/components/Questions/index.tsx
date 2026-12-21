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
 * Use it once per page: a page has one FAQPage. `level` is the questions' heading level: h2 when they sit straight
 * under the page's h1, h3 under a section heading.
 */
export default function Questions({
  set,
  level = 'h3',
}: {
  set: keyof typeof sets;
  level?: 'h2' | 'h3';
}): ReactNode {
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
          <Heading as={level}>{q}</Heading>
          <p>{a}</p>
          {link ? <p><Link to={to ?? href}>{link}</Link></p> : null}
        </section>
      ))}
    </>
  );
}
