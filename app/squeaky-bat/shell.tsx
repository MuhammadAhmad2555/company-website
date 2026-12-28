import Image from 'next/image';
import { Wordmark } from '../brand';
import Motion from '../motion';
import GamesHeader from '../games/header';
import { gamesUrl } from '../games/urls';
import icon from './icon.png';
import { developer } from './site';

const links = [
  { href: '/', label: 'Home' },
  { href: '/#help', label: 'Help' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: gamesUrl, label: 'All games' },
];

/** Header, footer and motion layer around each page. `path` is the page's address on squeakybat.games.arcx9.com. */
export default function Shell({ path, children }: { path: string; children: React.ReactNode }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Motion />
    <GamesHeader path={path} links={links} brand={<>
      <Image className="sb-icon" src={icon} alt="" width={36} height={36} unoptimized />
      <span className="brand-word">Squeaky <b>Bat</b></span>
    </>} />
    <main id="main">{children}</main>
    <footer className="footer">
      <div className="shell footer-main">
        <a href="https://arcx9.com" aria-label="ArcX9 home"><Wordmark /></a>
        <div className="footer-nav">
          <a href={gamesUrl}>All games</a>
          <a href="/privacy">Privacy policy</a>
          <a href="/terms">Terms of use</a>
        </div>
        <a className="back-top" href="#top" aria-label="Back to top" data-magnetic>↑</a>
      </div>
      <div className="shell footer-bottom"><span>© 2026 {developer}</span></div>
    </footer>
  </>;
}
