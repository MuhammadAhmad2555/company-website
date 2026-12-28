'use client';

import { useState } from 'react';
import './games.css';

export type MenuLink = { href: string; label: string };

/** The menu bar shared by the games home page and every game site. It always ends with a button to the company website. `path` is the address of the open page. */
export default function GamesHeader({ brand, links, path }: { brand: React.ReactNode; links: MenuLink[]; path: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return <header className={`topbar games-topbar${open ? ' is-open' : ''}`} id="top">
    <div className="shell topbar-inner">
      <a className="brand" href="/" onClick={close}>{brand}</a>
      <nav id="main-navigation" className="topbar-nav" aria-label="Main menu" onKeyDown={(event) => { if (event.key === 'Escape') { close(); document.querySelector<HTMLButtonElement>('.topbar-toggle')?.focus(); } }}>
        <div className="topbar-links">
          {links.map((link) => <a key={link.label} href={link.href} className={path === link.href ? 'is-active' : undefined} aria-current={path === link.href ? 'page' : undefined} onClick={close}>{link.label}</a>)}
          <a className="games-company" href="https://arcx9.com">ArcX9 website</a>
        </div>
      </nav>
      <button className="topbar-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><span /><span /></button>
    </div>
  </header>;
}
