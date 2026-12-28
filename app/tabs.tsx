'use client';

import { useEffect, useRef, useState } from 'react';

type Tab = { id: string; label: string; content: React.ReactNode };

/** Category tabs. Each tab has its own address, such as #websites, so that links can open it. */
export default function Tabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const listRef = useRef<HTMLDivElement>(null);
  const ids = tabs.map((tab) => tab.id).join(' ');

  useEffect(() => {
    const openFromAddress = () => {
      const id = location.hash.slice(1);
      if (!ids.split(' ').includes(id)) return;
      setActive(id);
      listRef.current?.scrollIntoView();
    };
    openFromAddress();
    addEventListener('hashchange', openFromAddress);
    return () => removeEventListener('hashchange', openFromAddress);
  }, [ids]);

  const select = (id: string) => {
    setActive(id);
    history.replaceState(history.state, '', `#${id}`);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const at = tabs.findIndex((tab) => tab.id === active);
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1 + tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const { id } = tabs[next % tabs.length];
    select(id);
    document.getElementById(`tab-${id}`)?.focus();
  };

  return <>
    <div className="tabs" role="tablist" aria-label={label} ref={listRef} onKeyDown={onKeyDown}>
      {tabs.map((tab) => <button key={tab.id} id={`tab-${tab.id}`} type="button" role="tab" aria-selected={active === tab.id} aria-controls={tab.id} tabIndex={active === tab.id ? 0 : -1} onClick={() => select(tab.id)}>{tab.label}</button>)}
    </div>
    {tabs.map((tab) => <div key={tab.id} id={tab.id} role="tabpanel" aria-labelledby={`tab-${tab.id}`} hidden={active !== tab.id}>{tab.content}</div>)}
  </>;
}
