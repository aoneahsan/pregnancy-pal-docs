import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import HomeGuide from '@site/src/components/HomeGuide';
import HomepageHero from '@site/src/components/HomepageHero';

export default function Home(): ReactNode {
  return (
    <Layout
      title="How each part of your record works"
      description="Guides to Pregnancy Pal: setting your dates, visits, medication, kicks, feeds, the visit report, sharing with a partner, and what works with no signal."
    >
      <main>
        <HomepageHero />
        <HomeGuide />
      </main>
    </Layout>
  );
}
