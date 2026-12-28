import type { Metadata } from 'next';
import Image from 'next/image';
import { Wordmark } from '../brand';
import Motion from '../motion';
import icon from '../squeaky-bat/icon.png';
import Words from '../words';
import './games.css';

const description = 'The home of ArcX9 games. Our first game, Squeaky Bat, is coming to Android.';

export const metadata: Metadata = {
  metadataBase: new URL('https://games.arcx9.com'),
  title: 'ArcX9 Games',
  description,
  alternates: { canonical: '/' },
  openGraph: { title: 'ArcX9 Games', description, url: '/', siteName: 'ArcX9 Games', type: 'website' },
};

// The dev server serves the game site at the same name on localhost.
const squeakyBat = process.env.NODE_ENV === 'development'
  ? `http://squeakybat.games.localhost:${process.env.PORT ?? 3000}`
  : 'https://squeakybat.games.arcx9.com';

export default function Games() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Motion />
    <header className="topbar" id="top">
      <div className="shell topbar-inner">
        <a className="brand" href="/" aria-label="ArcX9 Games home"><Wordmark /><span className="games-word">Games</span></a>
        <a className="games-company" href="https://arcx9.com">arcx9.com</a>
      </div>
    </header>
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
        <article className="product-feature" data-reveal>
          <div className="product-info">
            <span className="product-tag">COMING TO ANDROID</span>
            <h3>Squeaky <span>Bat</span></h3>
            <p>You are a tiny bat in a dark cave. Squeak to see the walls for a moment, find the crystal and fly to the exit. But every monster your squeak touches wakes up.</p>
            <div className="product-points"><span>60 caves</span><span>3 worlds</span><span>Free, with ads</span><span>Plays offline</span></div>
            <a className="button button-primary" href={squeakyBat} data-magnetic>See the game <span aria-hidden="true">→</span></a>
          </div>
          <div className="games-art"><div className="phone-glow" /><Image src={icon} alt="The Squeaky Bat icon: a purple bat with big yellow eyes" width={192} height={192} unoptimized /></div>
        </article>
      </section>
    </main>
    <footer className="footer">
      <div className="shell footer-main">
        <a href="https://arcx9.com" aria-label="ArcX9 home"><Wordmark /></a>
        <div className="footer-nav"><a href={squeakyBat}>Squeaky Bat</a><a href="https://arcx9.com">ArcX9 website</a></div>
        <a className="back-top" href="#top" aria-label="Back to top" data-magnetic>↑</a>
      </div>
      <div className="shell footer-bottom"><span>© 2026 ArcX9 Technologies. All rights reserved.</span></div>
    </footer>
  </>;
}
