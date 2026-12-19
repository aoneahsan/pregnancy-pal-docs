import type {ReactNode} from 'react';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Footer from '@theme-original/Footer';
import MoreFromZaions from '@site/src/components/MoreFromZaions';

/** The theme's footer, with the other Zaions products before it on every page but the one that lists them all. */
export default function FooterWrapper(): ReactNode {
  const {pathname} = useLocation();
  const listsThem = pathname.replace(/\/$/, '') === useBaseUrl('/ecosystem').replace(/\/$/, '');
  return (
    <>
      {listsThem ? null : <MoreFromZaions />}
      <Footer />
    </>
  );
}
