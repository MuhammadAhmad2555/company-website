'use client';

import { useEffect, useRef, useState } from 'react';
import { Wordmark } from './brand';

const links: { href: string; label: string; items?: { href: string; label: string }[] }[] = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#products', label: 'Applications', items: [
    { href: '#apps', label: 'Apps' },
    { href: '#websites', label: 'Websites' },
    { href: '#games', label: 'Games' },
  ] },
  { href: '#process', label: 'Process' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const [dropdown, setDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const close = () => { setOpen(false); setDropdown(false); };

  // Scroll-spy: highlight the link whose section crosses the middle of the viewport.
  useEffect(() => {
    const watched = [document.querySelector('.hero'), ...links.map((l) => document.querySelector(l.href))].filter(Boolean) as Element[];
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id ? `#${entry.target.id}` : null);
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    watched.forEach((el) => io.observe(el));
    const onResize = () => { if (innerWidth > 860) setOpen(false); };
    addEventListener('resize', onResize);
    return () => { io.disconnect(); removeEventListener('resize', onResize); };
  }, []);

  // A tap or click anywhere else closes the dropdown.
  useEffect(() => {
    if (!dropdown) return;
    const onPointerDown = (event: PointerEvent) => { if (!dropdownRef.current?.contains(event.target as Node)) setDropdown(false); };
    addEventListener('pointerdown', onPointerDown);
    return () => removeEventListener('pointerdown', onPointerDown);
  }, [dropdown]);

  // Sliding pill follows hover, falling back to the active section.
  const target = hovered ?? active;
  useEffect(() => {
    const wrap = linksRef.current;
    const pill = indicatorRef.current;
    if (!wrap || !pill) return;
    const el = target ? wrap.querySelector<HTMLElement>(`[data-nav="${target}"]`) : null;
    if (!el) { pill.style.opacity = '0'; return; }
    pill.style.opacity = '1';
    pill.style.width = `${el.offsetWidth}px`;
    pill.style.transform = `translateX(${el.offsetLeft}px)`;
  }, [target]);

  return <header className={`topbar${open ? ' is-open' : ''}`} id="top">
    <div className="shell topbar-inner">
      <a className="brand" href="#top" aria-label="ArcX9 home" onClick={close}><Wordmark /></a>
      <nav id="main-navigation" className="topbar-nav" aria-label="Main navigation" onKeyDown={(event) => { if (event.key !== 'Escape') return;
        if (dropdown) { setDropdown(false); dropdownRef.current?.querySelector('button')?.focus(); return; }
        close(); document.querySelector<HTMLButtonElement>('.topbar-toggle')?.focus();
      }}>
        <div className="topbar-links" ref={linksRef} onMouseLeave={() => setHovered(null)}>
          <span className="topbar-indicator" ref={indicatorRef} aria-hidden="true" />
          {links.map((link) => link.items ? (
            <div key={link.href} className="topbar-dropdown" data-nav={link.href} ref={dropdownRef}
              onPointerEnter={(event) => { setHovered(link.href); if (event.pointerType === 'mouse') setDropdown(true); }}
              onPointerLeave={(event) => { if (event.pointerType === 'mouse') setDropdown(false); }}
              onFocus={() => setHovered(link.href)}
              onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) { setHovered(null); setDropdown(false); } }}>
              {/* A mouse has already opened it by pointing, so its click must not close it again. */}
              <button type="button" className={active === link.href ? 'is-active' : undefined} aria-expanded={dropdown} aria-controls="applications-menu" onClick={(event) => setDropdown((event.nativeEvent as PointerEvent).pointerType === 'mouse' || !dropdown)}>
                {link.label}<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2 3.5 3 3 3-3" /></svg>
              </button>
              <div className="topbar-submenu" id="applications-menu" hidden={!dropdown}>
                <div>{link.items.map((item) => <a key={item.href} href={item.href} onClick={close}>{item.label}</a>)}</div>
              </div>
            </div>
          ) : <a key={link.href} data-nav={link.href} href={link.href} className={active === link.href ? 'is-active' : undefined} aria-current={active === link.href ? 'location' : undefined} onMouseEnter={() => setHovered(link.href)} onFocus={() => setHovered(link.href)} onBlur={() => setHovered(null)} onClick={close}>{link.label}</a>)}
        </div>
      </nav>
      <a className="button button-primary topbar-cta" href="#contact" style={{ minHeight: 42, padding: '0 18px', fontSize: 12 }}>
        Start a project
      </a>
      <button className="topbar-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><span /><span /></button>
    </div>
  </header>;
}
