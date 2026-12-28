import type { Metadata } from 'next';
import { Wordmark } from '../brand';
import Motion from '../motion';
import Words from '../words';
import GamesHeader from './header';
import SqueakyBatCard from './squeaky-bat-card';
import { squeakyBatUrl } from './urls';

const description = 'The home of ArcX9 games. Our first game, Squeaky Bat, is coming to Android.';

export const metadata: Metadata = {
  metadataBase: new URL('https://games.arcx9.com'),
  title: 'ArcX9 Games',
  description,
  alternates: { canonical: '/' },
  openGraph: { title: 'ArcX9 Games', description, url: '/', siteName: 'ArcX9 Games', type: 'website' },
};

const links = [
  { href: '/', label: 'Home' },
  { href: squeakyBatUrl, label: 'Squeaky Bat' },
];

export default function Games() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Motion />
    <GamesHeader path="/" links={links} brand={<><Wordmark /><span className="games-word">Games</span></>} />
    <main id="main">
      <section className="hero games-hero">
        <div className="hero-spotlight" aria-hidden="true" />
        <div className="hero-fade" aria-hidden="true" />
        <div className="shell"><div className="hero-inner">
          <h1 className="split-title">
            <span className="line"><Words text="Small games," start={0} /></span>{' '}
            <span className="line"><Words text="made to be played." start={2} className="accent" /></span>
          </h1>
          <p className="hero-lede">This is the home of ArcX9 games. The first one takes you into a dark cave, with only a squeak to see by.</p>
        </div></div>
      </section>

      <section className="shell games-list" aria-label="Games">
        <SqueakyBatCard />
      </section>
    </main>
    <footer className="footer">
      <div className="shell footer-main">
        <a href="https://arcx9.com" aria-label="ArcX9 home"><Wordmark /></a>
        <div className="footer-nav"><a href={squeakyBatUrl}>Squeaky Bat</a><a href="https://arcx9.com">ArcX9 website</a></div>
        <a className="back-top" href="#top" aria-label="Back to top" data-magnetic>↑</a>
      </div>
      <div className="shell footer-bottom"><span>© 2026 ArcX9 Technologies. All rights reserved.</span></div>
    </footer>
  </>;
}
