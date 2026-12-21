import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {platformHref} from '@site/src/data/platforms';
import {OWNER_URL, PERSON} from '@site/src/data/publisher';

const TITLE = 'About the developer of Pregnancy Pal';
const DESCRIPTION =
  'Ahsan Mahmood, aoneahsan online, builds Pregnancy Pal and writes these docs with the Zaions team. What he wanted the app to be, and its dates since 2025.';
const APP_URL = platformHref('web');
const LIFEWELL_URL = 'https://lifewell.aoneahsan.com';

/** Each date is from the project's git history, its release records or its store record. */
const JOURNEY = [
  ['2025-08-25', 'August 25, 2025', 'The first code for the first Pregnancy Pal, written by a small team Ahsan led.'],
  ['2025-10-01', 'October 1, 2025', 'The first web version went live.'],
  ['2025-11-08', 'November 8, 2025', 'The first Android release on Google Play.'],
  ['2026-06-08', 'June 8, 2026', 'These docs started.'],
  ['2026-11-05', 'November 5, 2026', 'The rebuild began, with a clickable design of every page drawn before any code.'],
  ['2026-11-07', 'November 7, 2026', 'The rebuilt Pregnancy Pal went live on the web, around one record for before, during and after.'],
  ['2026-11-08', 'November 8, 2026', 'Speak arrived, for saying what happened when your hands are full.'],
  ['2026-11-11', 'November 11, 2026', 'Plus and Family opened, with the visit report and a seat for a partner.'],
  ['2026-11-12', 'November 12, 2026', 'The rebuilt Android app reached everyone on Google Play.'],
  ['2026-11-16', 'November 16, 2026', 'Organizations could license Pregnancy Pal to run under their own name.'],
  ['2026-11-21', 'November 21, 2026', 'Two-step sign-in, and a way to connect your own calendar, assistant or script.'],
] as const;

/** `/about-developer`: who builds Pregnancy Pal, what he meant it to be, and its dated journey. */
export default function AboutDeveloper(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const url = `${siteConfig.url}/about-developer/`;
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify([
            {'@context': 'https://schema.org', '@type': 'AboutPage', name: TITLE, description: DESCRIPTION, url, about: PERSON, mainEntity: PERSON},
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {'@type': 'ListItem', position: 1, name: 'Pregnancy Pal Docs', item: `${siteConfig.url}/`},
                {'@type': 'ListItem', position: 2, name: 'About the developer', item: url},
              ],
            },
          ])}
        </script>
      </Head>
      <main className="container margin-vert--xl">
        <Heading as="h1">Built by Ahsan Mahmood</Heading>
        <p>
          Ahsan Mahmood, aoneahsan online, builds <Link href={APP_URL}>Pregnancy Pal</Link> with the Zaions team, and
          these docs with it. He built it so that a woman at the doctor&rsquo;s doesn&rsquo;t have to wonder where a
          report went or what a result said, because it&rsquo;s already in her record.
        </p>
        <p>
          <Link className="button button--primary" href={OWNER_URL}>Visit Ahsan&rsquo;s portfolio</Link>{' '}
          <Link className="button button--secondary" href="https://zaions.com">Zaions, his company</Link>
        </p>

        <Heading as="h2" id="vision">What he wanted it to be</Heading>
        <p>
          From the name, Pregnancy Pal sounds as if it&rsquo;s only for pregnancy. Ahsan never meant it that way. He
          wanted it to work for any woman: a girl tracking her periods, someone keeping on top of her medication, a
          married couple planning a pregnancy and wanting to keep track of everything.
        </p>
        <p>
          The person he had in mind most, though, was a pregnant woman keeping her medication, her baby&rsquo;s
          week-by-week development and everything else in one place, with a reminder for an appointment or an injection
          due in a given week. And it doesn&rsquo;t end with the birth: feeds, vaccinations and medication carry on in
          the same record.
        </p>
        <p>
          Pregnancy Pal came first. When he wanted something for everybody, he built{' '}
          <Link href={LIFEWELL_URL}>LifeWell</Link>, which has long outgrown it.
        </p>

        <Heading as="h2" id="journey">The journey, with dates</Heading>
        <ol>
          {JOURNEY.map(([iso, date, text]) => (
            <li key={iso + text}>
              <time dateTime={iso}>{date}</time>: {text}
            </li>
          ))}
        </ol>

        <Heading as="h2" id="how-its-built">How it&rsquo;s built</Heading>
        <p>
          The web app is React and TypeScript. Records live in Supabase, with Google sign-in, and every table refuses
          anyone who isn&rsquo;t you or the partner you invited. The Android app is the same code inside Capacitor. These
          docs are a Docusaurus site. The app never suggests a dose, never diagnoses, and never puts export or deletion
          behind a plan.
        </p>

        <Heading as="h2" id="more">More from Ahsan and Zaions</Heading>
        <ul>
          <li><Link to="/ecosystem">Every product from Zaions</Link></li>
          <li><Link href={`${OWNER_URL}/projects`}>Ahsan&rsquo;s projects</Link></li>
          <li><Link href="https://zaions.com">zaions.com</Link></li>
          <li><Link href="https://github.com/aoneahsan">GitHub</Link></li>
          <li><Link href="https://www.linkedin.com/in/aoneahsan">LinkedIn</Link></li>
        </ul>

        <Heading as="h2" id="contact">Getting in touch</Heading>
        <p>
          Questions about the app go to the team: <Link to="/docs/help/contact">contact us</Link>, and someone reads it.
          The app has a longer <Link href={`${APP_URL}/about-developer`}>about the developer</Link> page. If
          it&rsquo;s about your health or your baby, call your doctor or midwife first.
        </p>
      </main>
    </Layout>
  );
}
