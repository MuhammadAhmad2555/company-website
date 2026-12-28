import { Wordmark } from '../brand';
import Motion from '../motion';
import Header from './header';
import { developer } from './site';

/** Header, footer and motion layer around each page. `path` is the page's address on squeakybat.games.arcx9.com. */
export default function Shell({ path, children }: { path: string; children: React.ReactNode }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Motion />
    <Header path={path} />
    <main id="main">{children}</main>
    <footer className="footer">
      <div className="shell footer-main">
        <a href="https://arcx9.com" aria-label="ArcX9 home"><Wordmark /></a>
        <div className="footer-nav">
          <a href="https://games.arcx9.com">More games</a>
          <a href="/privacy">Privacy policy</a>
          <a href="/terms">Terms of use</a>
        </div>
        <a className="back-top" href="#top" aria-label="Back to top" data-magnetic>↑</a>
      </div>
      <div className="shell footer-bottom"><span>© 2026 {developer}</span></div>
    </footer>
  </>;
}
