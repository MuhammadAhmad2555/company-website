import type { Metadata } from 'next';
import Hero from './hero';
import Shell from './shell';
import { contactEmail } from './site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const moves: [string, string][] = [
  ['Drag to fly', 'Put your thumb anywhere on the screen and guide the bat through the dark.'],
  ['Tap to squeak', 'The sound lights up the cave around you. Remember the path before it fades.'],
  ['Trick them', 'Woken monsters run to where you made the sound, not to you. Be somewhere else when they arrive.'],
  ['Stay quiet', 'Use fewer squeaks to earn all three stars. There is no timer, and you can try again as often as you like.'],
];

const worlds: [string, string, string][] = [
  ['LEVELS 1–20', 'Plum Cave', 'Learn to fly and squeak, then meet your first monsters.'],
  ['LEVELS 21–40', 'Crystal Cave', 'Four monsters in every maze, and later five.'],
  ['LEVELS 41–60', 'Deep Cave', 'Five monsters in every maze, all the way down.'],
];

export default function SqueakyBat() {
  return <Shell path="/">
    <Hero />

    <section className="process section"><div className="shell">
      <div className="section-kicker" data-reveal><span>01</span><i /> HOW TO PLAY</div>
      <div className="process-layout">
        <div className="process-lead" data-reveal><h2>Squeak, then <em>fly away.</em></h2></div>
        <div className="process-steps" data-stagger>
          {moves.map(([title, text], i) => (
            <article key={title}>
              <span className="step-number">0{i + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </div></section>

    <section className="section shell">
      <div className="section-kicker" data-reveal><span>02</span><i /> THE CAVES</div>
      <div className="section-heading"><h2 data-reveal>60 caves in <em>3 worlds.</em></h2></div>
      <div className="service-grid" data-stagger>
        {worlds.map(([levels, name, text]) => (
          <article className="service-card sb-world" key={name} data-tilt>
            <div className="service-meta">{levels}</div>
            <h3>{name}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="contact section shell sb-help" id="help">
      <div className="contact-inner" data-reveal>
        <h2>Need <em>help?</em></h2>
        <p>Found a problem or have a question about Squeaky Bat? Write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Tell us which phone you have and which level you were on.</p>
        <p>The game is free and shows ads. It has no purchases, needs no account and can be played offline. It is made for players aged 13 and over.</p>
      </div>
    </section>
  </Shell>;
}
