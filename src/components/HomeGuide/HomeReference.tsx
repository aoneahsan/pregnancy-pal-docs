import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {platformHref} from '@site/src/data/platforms';
import {OWNER_URL} from '@site/src/data/publisher';
import styles from './styles.module.css';

const APP_URL = platformHref('web');

/** What keeps working with no signal, and the two habits that protect unsynced logs. */
export function NoSignal(): ReactNode {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Heading as="h2" id="no-signal" className={styles.title}>The quick logs work with no signal</Heading>
        <div className={styles.prose}>
          <p>
            Kicks, contractions, water, symptoms, doses you&rsquo;ve taken and the baby&rsquo;s feeds all save with no
            signal and sync when you&rsquo;re back, with no duplicates. A banner says you&rsquo;re offline and how many
            logs are waiting. Anything already kept on that device can be read.
          </p>
          <p>
            A blood pressure or weight reading, a period, a new or changed visit, a new medicine, Speak and suggestions
            all need a connection.
          </p>
          <p>
            Two habits matter. In a browser, keep the tab open, because reloading the page needs a connection; the
            Android app opens without one. And don&rsquo;t sign out with logs waiting, because signing out clears the
            device.
          </p>
          <p>
            Before you go into hospital, open the app on the phone you&rsquo;re taking while you still have a signal, and
            look at your visits and questions once. <Link to="/docs/help/offline-and-updates">No signal, and updates</Link>{' '}
            has the full table.
          </p>
        </div>
      </div>
    </section>
  );
}

/** The two AI features: what they send, where they stop, and how many a month. */
export function SpeakAndSuggestions(): ReactNode {
  return (
    <section className={`${styles.section} ${styles.butter}`}>
      <div className={styles.inner}>
        <Heading as="h2" id="speak-and-suggestions" className={styles.title}>Speak and suggestions stay off until you turn them on</Heading>
        <div className={styles.prose}>
          <Heading as="h3" id="speak">Speak</Heading>
          <p>
            Speak is for when your hands are full. You say what happened, it sets out drafts, a weight, a symptom, a water
            count, and each draft shows the words it came from. Nothing joins your record until you press Save.
          </p>
          <p>
            The sound is stored privately, sent to a transcription provider and deleted after 24 hours. Your words, the
            names of your medicines and today&rsquo;s date go to an AI provider to make the drafts. Your name, email,
            doctor, clinic and partner&rsquo;s details stay out. There are 20 drafts a month on Free and 100 on Plus and
            Family. <Link to="/docs/care/speak">Speak</Link> has the rest.
          </p>
          <Heading as="h3" id="suggestions">Suggestions</Heading>
          <p>
            Suggestions are patterns from your own record, worded so you can ask your doctor about them. Before you turn
            them on, the page shows exactly which facts would be sent. Nothing goes until you press Look for patterns.
          </p>
          <p>
            Each suggestion names the part of your record it came from, and you can put it on your question list or hide
            it. When nothing comes back, there was no pattern to point out; it isn&rsquo;t an all-clear. Free has 5 a
            month, Plus and Family 25. <Link to="/docs/care/suggestions">Suggestions</Link> lists what is sent and what
            never is.
          </p>
        </div>
      </div>
    </section>
  );
}

const WORDS = [
  ['Today', 'The page the app opens on: your week, the quick logs, today\u2019s doses and your next visit.'],
  ['The tape', 'The strip across the top of each page, from before pregnancy to the months after the birth. It moves when your dates do.'],
  ['Log', 'Where readings and symptoms go: blood pressure, weight, symptoms, kicks and contractions, each with its date.'],
  ['Visit report', 'One page built from your record for an appointment, questions first. On Plus and Family.'],
  ['Capsule', 'One part of your record in Profile. Move it into the overlap and your partner can see that part.'],
  ['Draft', 'What Speak sets out from what you said. It is yours to change or leave out before anything is saved.'],
  ['Reminder', 'One dose time or one visit reminder. Each plan has a number of them.'],
  ['Access key', 'A key you make in Account, Other apps, so your own script can read or change your record.'],
  ['Calendar feed', 'A private address that shows your visits, dose times and due date in another calendar.'],
] as const;

/** The app's own nouns, each in one sentence. */
export function Words(): ReactNode {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Heading as="h2" id="words" className={styles.title}>Words you&rsquo;ll see in these guides</Heading>
        <dl className={styles.prose}>
          {WORDS.map(([word, text]) => (
            <div key={word}>
              <dt>{word}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const FIXES = [
  {
    id: 'week-looks-wrong', title: 'The week looks wrong',
    text: 'Your week comes from the due date in Profile, under your pregnancy details. If the clinic moved your date, change it there and the tape moves with it.',
    to: '/docs/getting-started/sign-in', link: 'Setting your dates',
  },
  {
    id: 'reminder-late', title: 'A reminder came late',
    text: 'Android reminders are inexact by design and can arrive a few minutes after the time. For a medicine that must be taken at an exact minute, set an alarm too.',
    to: '/docs/record/medication', link: 'Medication reminders',
  },
  {
    id: 'log-not-saved', title: 'A log didn\u2019t save',
    text: 'If one log can\u2019t be saved, the app says so and keeps it on the device so you can try again. If it still won\u2019t save, write to the team with what you saw.',
    to: '/docs/help/contact', link: 'Contact the team',
  },
  {
    id: 'no-reminders-left', title: 'There are no reminders left',
    text: 'You can still add the medicine or the visit and tick it off; it won\u2019t remind you. Plus and Family have 25 reminders each.',
    to: '/docs/plans', link: 'How reminders are counted',
  },
  {
    id: 'older-history', title: 'Older history is out of view',
    text: 'On Free you look back through the current pregnancy. Everything older is still stored and in your export, and shows again on Plus or Family.',
    to: '/docs/plans', link: 'If you go back to Free',
  },
] as const;

/** Where to look when something isn't as expected. */
export function Fixes(): ReactNode {
  return (
    <section className={`${styles.section} ${styles.butter}`}>
      <div className={styles.inner}>
        <Heading as="h2" id="when-something-looks-wrong" className={styles.title}>When something doesn&rsquo;t look right</Heading>
        <div className={styles.prose}>
          {FIXES.map((fix) => (
            <div key={fix.id}>
              <Heading as="h3" id={fix.id}>{fix.title}</Heading>
              <p>
                {fix.text} <Link to={fix.to}>{fix.link}</Link>.
              </p>
            </div>
          ))}
          <p>
            If what&rsquo;s wrong is about your health or your baby, call your doctor or midwife. These docs and the app
            can&rsquo;t tell you whether something is normal.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Your data, outside apps, and the white-label licence. */
export function DataAndOthers(): ReactNode {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Heading as="h2" id="your-data-and-other-apps" className={styles.title}>Your data, and other apps you connect</Heading>
        <div className={styles.prose}>
          <p>
            Exporting and deleting are free on every plan. In Profile, under Security, you can download the whole record
            as a file. Deleting your account deletes the record with it. <Link to="/docs/account/your-data">Export or
            delete your data</Link> has both.
          </p>
          <p>
            Your record is seen by you and by anyone you invite, one part at a time. The database refuses anyone
            else&rsquo;s request. An access key, an assistant such as Claude or ChatGPT, a webhook or a calendar feed
            reaches only the parts you tick, and you can take each one back in Account, Other apps. Two-step sign-in adds
            a code after Google.
          </p>
          <Heading as="h3" id="for-developers">For developers</Heading>
          <p>
            There are four ways in: an access key and the API, an assistant, webhooks, and a calendar feed. They&rsquo;re
            on every plan, Free included. What comes back is the record as you wrote it, nothing worked out from it. An
            outside app can never post in the community rooms, see your sign-in or payments, or change who your partner
            is. <Link to="/docs/developers">Pregnancy Pal for developers</Link> starts there.
          </p>
          <Heading as="h3" id="for-organizations">For clinics and organizations</Heading>
          <p>
            A white-label licence means Pregnancy Pal runs under an organization&rsquo;s own name, domain and colours,
            hosted by us. The people it looks after keep the same record these docs describe. There&rsquo;s also a
            source buyout. <Link to="/docs/white-label">White-label and licensing</Link> explains both, and the{' '}
            <Link href={`${APP_URL}/white-label/pricing`}>white-label prices page</Link> has the current prices.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Who writes these docs and who builds the app. */
export function AboutDocs(): ReactNode {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Heading as="h2" id="about-these-docs" className={styles.title}>About these docs</Heading>
        <div className={styles.prose}>
          <p>
            These docs started on June 8, 2026, and they change when the app does.
            The <Link to="/docs/developers/changelog">changelog</Link> lists what changed for connected apps. They&rsquo;re
            in English, the only language the app has for now.
          </p>
          <p>
            Pregnancy Pal is built by Ahsan Mahmood, the founder of Zaions, with the Zaions team. The first version
            reached Google Play in November 2025, and the app was rebuilt in November 2026 around one record from before
            pregnancy to after the birth. <Link to="/about-developer">About the developer</Link> has his reasons and the
            dates, and his own site is at <Link href={OWNER_URL}>aoneahsan.com</Link>.
          </p>
          <p>
            Found a page that&rsquo;s wrong or out of date? <Link to="/docs/help/contact">Tell the team</Link>, and say
            which page.
          </p>
        </div>
      </div>
    </section>
  );
}
