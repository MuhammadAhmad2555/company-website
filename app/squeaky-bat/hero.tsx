'use client';

import { useEffect, useRef } from 'react';
import Words from '../words';
import { startCave } from './cave';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const squeakRef = useRef<() => void>(undefined);
  const squeak = () => squeakRef.current?.();

  useEffect(() => {
    if (!canvasRef.current) return;
    const cave = startCave(canvasRef.current);
    squeakRef.current = cave.squeak;
    return cave.stop;
  }, []);

  return <section className="hero sb-hero">
    <div className="hero-spotlight" aria-hidden="true" />
    <div className="hero-fade" aria-hidden="true" />
    <div className="shell sb-hero-grid">
      <div className="hero-inner">
        <p className="eyebrow"><span className="status-dot" /> A FREE GAME, COMING TO ANDROID</p>
        <h1 className="split-title">
          <span className="line"><Words text="Your squeak is" start={0} /></span>{' '}
          <span className="line"><Words text="your only light" start={3} className="accent" /></span>
        </h1>
        <p className="hero-lede">You are a tiny bat in a dark cave. Squeak to see the walls for a moment, find the crystal and fly to the exit. But every monster your squeak touches wakes up.</p>
        <div className="hero-actions">
          <button className="button button-primary" type="button" onClick={squeak} data-magnetic>Squeak!</button>
        </div>
      </div>
      <canvas ref={canvasRef} className="sb-cave" onClick={squeak} role="img" aria-label="A dark cave maze from the game. Each squeak lights up the walls near the bat and wakes the monsters it reaches." />
    </div>
  </section>;
}
