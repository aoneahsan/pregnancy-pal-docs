import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Questions from '@site/src/components/Questions';
import {platformHref} from '@site/src/data/platforms';
import {HOME_UPDATED} from '@site/src/data/home';
import {AWeek, FirstTenMinutes, HowItFits, PartnerAndBaby, Reminders} from './HomeWalk';
import {AboutDocs, DataAndOthers, Fixes, NoSignal, SpeakAndSuggestions, Words} from './HomeReference';
import styles from './styles.module.css';

const APP_URL = platformHref('web');

const GUIDES = [
  {to: '/docs/record/visit-report', title: 'The visit report', text: 'your questions first, then what changed since the last appointment, on one page.'},
  {to: '/docs/record/logging', title: 'Logging readings and symptoms', text: 'blood pressure, weight, kicks and contractions, each with its date.'},
  {to: '/docs/record/medication', title: 'Medication', text: 'copying a prescription, ticking a dose and fixing a day you forgot.'},
  {to: '/docs/record/visits', title: 'Visits and questions', text: 'adding a scan, moving it, and keeping what you were told.'},
  {to: '/docs/record/cycle', title: 'Periods and fertile days', text: 'how the estimates are worked out, and how rough they can be.'},
  {to: '/docs/record/baby', title: 'After the birth', text: 'timing feeds with one hand, the vaccination card, weight and length.'},
  {to: '/docs/record/partner', title: 'Sharing with a partner', text: 'the four parts they can see, and how to take one back.'},
  {to: '/docs/care/food', title: 'Food', text: 'what to enjoy, limit and avoid, and how to hide what you don’t eat.'},
  {to: '/docs/care/speak', title: 'Speak', text: 'say what happened, check the draft, then save it.'},
  {to: '/docs/help/offline-and-updates', title: 'No signal, and updates', text: 'what still saves in a hospital basement.'},
  {to: '/docs/account/your-data', title: 'Export or delete your data', text: 'the whole record as a file, on every plan.'},
  {to: '/docs/compare', title: 'Coming from another app', text: 'what to copy from Flo, Ovia, The Bump and eight others.'},
] as const;

/** The docs home under the hero: what this is, the first steps, the guides and the first questions people have. */
export default function HomeGuide(): ReactNode {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.inner}>
          <Heading as="h2" id="what-youll-find-here" className={styles.title}>What you&rsquo;ll find here</Heading>
          <div className={styles.prose}>
            <p>
              <Link href={APP_URL}>Pregnancy Pal</Link> is a place to write down a pregnancy as it happens: the due date,
              the appointments, what you were prescribed, how many kicks you counted on Tuesday evening. It can start
              earlier, with your periods, and it goes on after the birth with feeds and vaccinations.
            </p>
            <p>
              These docs go through it one page at a time. Each guide says what a page is for, what it saves, what needs a
              connection, and what it leaves to your doctor or midwife. That last part matters. Pregnancy Pal doesn&rsquo;t
              diagnose, it never suggests a dose, and a cycle estimate in it isn&rsquo;t contraception.
            </p>
            <p>
              You can use it <Link href={APP_URL}>in a browser</Link> or{' '}
              <Link href={platformHref('android')}>on an Android phone</Link>, and it&rsquo;s the same record in both.
              There&rsquo;s no iPhone app yet, so people on an iPhone use Safari. The everyday record is free, and the{' '}
              <Link href={`${APP_URL}/pricing`}>plans page</Link> has what Plus and Family add.
            </p>
            <p>
              Some pages here are for other readers. <Link to="/docs/developers">Developers</Link> covers the API,
              assistants and calendar feeds. <Link to="/docs/white-label">White-label</Link> is for clinics and employers
              who&rsquo;d like to offer it under their own name.
            </p>
            <p className={styles.updated}>
              Last updated <time dateTime={HOME_UPDATED.iso}>{HOME_UPDATED.text}</time>
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.butter}`}>
        <div className={styles.inner}>
          <Heading as="h2" id="start-here" className={styles.title}>Start here</Heading>
          <ol className={styles.steps}>
            <li><Link to="/docs/getting-started/sign-in">Sign in and set your dates</Link>. Use the due date your clinic gave you, or the first day of your last period.</li>
            <li><Link to="/docs/record/visits">Add your next appointment</Link>, with a reminder and one thing you want to ask.</li>
            <li><Link to="/docs/record/medication">Copy in anything you take</Link>, from the prescription or the label.</li>
            <li>Open <Link to="/docs/getting-started/today">Today</Link> when something happens. Most days that&rsquo;s a press or two.</li>
            <li>Before the appointment, look over <Link to="/docs/record/visit-report">the visit report</Link>. It comes with Plus and Family.</li>
          </ol>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <Heading as="h2" id="popular-guides" className={styles.title}>Popular guides</Heading>
          <ul className={styles.guides}>
            {GUIDES.map((guide) => <li key={guide.to}><Link to={guide.to}>{guide.title}</Link>: {guide.text}</li>)}
          </ul>
          <p><Link to="/sitemap">Every page in the docs</Link></p>
        </div>
      </section>

      <FirstTenMinutes />
      <AWeek />
      <HowItFits />
      <Reminders />
      <PartnerAndBaby />
      <NoSignal />
      <SpeakAndSuggestions />
      <Words />
      <Fixes />
      <DataAndOthers />

      <section className={`${styles.section} ${styles.butter}`}>
        <div className={`${styles.inner} ${styles.questions}`}>
          <Heading as="h2" id="questions-before-you-start" className={styles.title}>Questions before you start</Heading>
          <Questions set="home" />
          <p>
            There are more in <Link to="/docs/help/faq">questions people ask</Link>, or you can{' '}
            <Link to="/docs/help/contact">write to the team</Link>.
          </p>
          <p>If you&rsquo;re worried about your health or your baby, call your doctor or midwife. Don&rsquo;t wait for an answer from us.</p>
        </div>
      </section>

      <AboutDocs />
    </>
  );
}
