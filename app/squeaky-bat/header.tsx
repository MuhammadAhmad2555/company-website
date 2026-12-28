'use client';

import Image from 'next/image';
import { useState } from 'react';
import icon from './icon.png';

const links = [
  { href: '/#help', label: 'Help' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
];

export default function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return <header className={`topbar${open ? ' is-open' : ''}`} id="top">
    <div className="shell topbar-inner">
      <a className="brand" href="/" onClick={close}>
        <Image className="sb-icon" src={icon} alt="" width={36} height={36} unoptimized />
        <span className="brand-word">Squeaky <b>Bat</b></span>
      </a>
      <nav id="main-navigation" className="topbar-nav" aria-label="Pages" onKeyDown={(event) => { if (event.key === 'Escape') { close(); document.querySelector<HTMLButtonElement>('.topbar-toggle')?.focus(); } }}>
        <div className="topbar-links">
          {links.map((link) => <a key={link.href} href={link.href} className={path === link.href ? 'is-active' : undefined} aria-current={path === link.href ? 'page' : undefined} onClick={close}>{link.label}</a>)}
        </div>
      </nav>
      <button className="topbar-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><span /><span /></button>
    </div>
  </header>;
}
