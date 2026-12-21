import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {platformHref} from '@site/src/data/platforms';
import styles from './styles.module.css';

const APP_URL = platformHref('web');

/** The first sitting with the app, in the order the screens come up. */
export function FirstTenMinutes(): ReactNode {
  return (
    <section className={`${styles.section} ${styles.butter}`}>
      <div className={styles.inner}>
        <Heading as="h2" id="first-ten-minutes" className={styles.title}>Your first ten minutes</Heading>
        <div className={styles.prose}>
          <p>
            Most people set up the record in one sitting, often in a waiting room. This is the order the screens come
            up in, and what each one asks for. You can stop after any step and come back to it.
          </p>
        </div>
        <ol className={styles.steps}>
          <li>
            Open <Link href={`${APP_URL}/auth`}>Pregnancy Pal</Link> and press Continue with Google. There&rsquo;s no
            password, and the same account opens the same record in a browser and on Android.
          </li>
          <li>
            Say where you are: before, during or after pregnancy. This decides where you start on the tape, the strip
            across the top of every page that runs from before pregnancy to the months after the birth.
          </li>
          <li>
            Add your dates. The due date your clinic gave you is the one to use. If you don&rsquo;t have one yet, the
            first day of your last period gives an estimate, and you can change it in Profile when the clinic moves it.
          </li>
          <li>
            Look at <Link to="/docs/getting-started/today">Today</Link>. It&rsquo;s the page the app opens on, with your
            week, kicks, water, today&rsquo;s doses, your weight and your next visit.
          </li>
          <li>
            Add the next appointment in <Link to="/docs/record/visits">Visits</Link>, with a reminder an hour, a day or two
            days before, and write one thing you want to ask.
          </li>
          <li>
            Copy each medicine from the label into <Link to="/docs/record/medication">Medication</Link>: the name, the
            dose and the time. The app won&rsquo;t suggest an amount or check the one you enter.
          </li>
          <li>
            If you want reminders for doses, turn them on as you add the medicine. Each dose time uses one of your
            plan&rsquo;s reminders.
          </li>
          <li>
            On the Family plan, invite your partner from Profile and choose what they can see. Nothing is shared until
            you switch it on.
          </li>
        </ol>
        <div className={styles.prose}>
          <p>
            That&rsquo;s the whole setup. Every main page has a Show me around button at the top if you want a short tour
            of it.
          </p>
        </div>
      </div>
    </section>
  );
}

/** One ordinary week, to show how small the daily part is. */
export function AWeek(): ReactNode {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Heading as="h2" id="a-week" className={styles.title}>What a week with the record looks like</Heading>
        <div className={styles.prose}>
          <p>
            The daily part is small on purpose. On most mornings you tick a tablet on Today and press a glass of water.
            Kicks, water and doses save as you press them, even with no signal, so you can do it on a bus or in a lift.
          </p>
          <p>
            When a question comes to you, for the midwife on Thursday or the scan next week, you write it down from Today
            or from Visits. Questions collect for the next appointment and go first on the visit report, because
            they&rsquo;re the thing people forget in the room.
          </p>
          <p>
            After you weigh yourself, or after a clinic takes your blood pressure, you add the reading in{' '}
            <Link to="/docs/record/logging">Log</Link>. Symptoms go there too, with the day you noticed them. You see your
            own line over time, with no averages from other people next to it.
          </p>
          <p>
            If you logged the same symptom on several of the last ten days, Today says so and suggests you ask your
            doctor about it. It doesn&rsquo;t say what it might mean. If you&rsquo;ve turned on{' '}
            <Link to="/docs/care/suggestions">suggestions</Link>, they can look across more of your record when you ask.
          </p>
          <p>
            Before the appointment, you open the <Link to="/docs/record/visit-report">visit report</Link>, print it or
            save a PDF, and take it with you. After the appointment, you write what they said in the visit&rsquo;s Notes
            box while you still remember it. That&rsquo;s the week.
          </p>
        </div>
      </div>
    </section>
  );
}

const SHELVES = [
  {to: '/docs/getting-started/sign-in', title: 'Getting started', text: 'Signing in, setting your dates, and the Today page. Read these first if you\u2019re new.'},
  {to: '/docs/record/logging', title: 'Your record', text: 'One guide for each part you write in: readings and symptoms, visits, medication, periods, the baby\u2019s section, sharing with a partner and the visit report.'},
  {to: '/docs/care/guides', title: 'Care', text: 'The parts that help you look after yourself: guides, food, exercise, wellness, suggestions and Speak. Each says where it stops.'},
  {to: '/docs/community', title: 'Community', text: 'The rooms where people at about the same stage share what happened to them, and how reporting and blocking work.'},
  {to: '/docs/account/your-data', title: 'Your account', text: 'Exporting or deleting your record, appearance settings, and claiming an account from the first version of the app.'},
  {to: '/docs/plans', title: 'Plans', text: 'What Free, Plus and Family include, how reminders are counted, and what happens if you go back to Free.'},
  {to: '/docs/help/offline-and-updates', title: 'Help', text: 'What works with no signal, how updates arrive, questions people ask, and how to write to the team.'},
  {to: '/docs/compare', title: 'Coming from another app', text: 'What to copy across from eleven other pregnancy, period and baby apps, read from their own pages with a date.'},
] as const;

/** The shelves of the docs, so a reader knows where a guide will be before searching. */
export function HowItFits(): ReactNode {
  return (
    <section className={`${styles.section} ${styles.butter}`}>
      <div className={styles.inner}>
        <Heading as="h2" id="how-the-docs-are-arranged" className={styles.title}>How these docs are arranged</Heading>
        <div className={styles.prose}>
          <p>
            The guides follow the app&rsquo;s own pages, so the name of a page in the app is usually the name of its
            guide here. There are eight shelves.
          </p>
        </div>
        <ul className={styles.guides}>
          {SHELVES.map((shelf) => (
            <li key={shelf.to}>
              <Link to={shelf.to}>{shelf.title}</Link>: {shelf.text}
            </li>
          ))}
        </ul>
        <div className={styles.prose}>
          <p>
            Two more shelves are for other readers: <Link to="/docs/developers">developers</Link>, and organizations
            looking at a <Link to="/docs/white-label">white-label licence</Link>. They&rsquo;re near the end of this page.
          </p>
        </div>
      </div>
    </section>
  );
}

/** How reminders are counted, and what to expect from their timing. */
export function Reminders(): ReactNode {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Heading as="h2" id="reminders" className={styles.title}>Reminders are counted one time at a time</Heading>
        <div className={styles.prose}>
          <p>
            Each dose time and each visit reminder counts as one. A tablet you take at breakfast and at bedtime uses two.
            Free has 5, Plus has 25, and on Family each of you has 25.
          </p>
          <p>
            If you&rsquo;ve used them all, you can still add the medicine or the visit and tick it off. It just
            won&rsquo;t remind you. Medical reminders and safety notes are never behind a price.
          </p>
          <p>
            On Android, reminders arrive as notifications. They&rsquo;re inexact by design, so an 8:00 reminder may come
            a few minutes late. If a medicine has to be taken at an exact minute, set an alarm on your phone as well.
          </p>
          <p>
            Moving a visit moves its reminder with it. If you&rsquo;d like visits and dose times in Google Calendar or on
            an iPhone, a <Link to="/docs/developers/calendar-feed">calendar feed</Link> can show them, with plain titles
            if you&rsquo;d rather nobody reads them over your shoulder.
          </p>
        </div>
      </div>
    </section>
  );
}

/** The partner view, and the baby's section after the birth. */
export function PartnerAndBaby(): ReactNode {
  return (
    <section className={`${styles.section} ${styles.butter}`}>
      <div className={styles.inner}>
        <Heading as="h2" id="partner-and-baby" className={styles.title}>A partner, and then a baby</Heading>
        <div className={styles.prose}>
          <Heading as="h3" id="if-youre-the-partner">If you&rsquo;re the partner</Heading>
          <p>
            You&rsquo;ll get an invite link from the person whose record it is. It works once, for 7 days, and only for
            the Google account it was made for. You sign in with your own Google account, and you get your own 25
            reminders.
          </p>
          <p>
            You see up to four parts: visits and scans, kicks, medication, and symptoms and notes. Which ones is their
            choice, and they can take any of them back. Their cycle, the baby&rsquo;s section and the rest stay with
            them. <Link to="/docs/record/partner">Sharing with a partner</Link> has the details.
          </p>
          <Heading as="h3" id="after-the-birth">After the birth</Heading>
          <p>
            The baby gets a section of their own with three tabs: Feeds, Vaccinations and Growth. Your own record carries
            on beside it.
          </p>
          <p>
            The feed timer is built for one hand. Press a side to start, press the other side to switch, and press again
            to stop. It keeps going if the phone locks. Forgot to start it? Add one by hand with the time, the side and
            the minutes.
          </p>
          <p>
            The vaccination card is copied from the card your clinic gave you. Schedules differ by country, so the app
            never says what&rsquo;s due. Growth shows your baby&rsquo;s own line, with no chart of other babies behind it.{' '}
            <Link to="/docs/record/baby">After the birth</Link> covers all three tabs.
          </p>
        </div>
      </div>
    </section>
  );
}
