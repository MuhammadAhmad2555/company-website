import Image from 'next/image';
import icon from '../squeaky-bat/icon.png';
import './games.css';
import { squeakyBatUrl } from './urls';

/** Shown on the games home page and under Applications on the company website. */
export default function SqueakyBatCard() {
  return (
    <article className="product-feature" data-reveal>
      <div className="product-info">
        <span className="product-tag">COMING TO ANDROID</span>
        <h3>Squeaky <span>Bat</span></h3>
        <p>You are a tiny bat in a dark cave. Squeak to see the walls for a moment, find the crystal and fly to the exit. But every monster your squeak touches wakes up.</p>
        <div className="product-points"><span>60 caves</span><span>3 worlds</span><span>Free, with ads</span><span>Plays offline</span></div>
        <a className="button button-primary" href={squeakyBatUrl} data-magnetic>See the game <span aria-hidden="true">→</span></a>
      </div>
      <div className="games-art"><div className="phone-glow" /><Image src={icon} alt="The Squeaky Bat icon: a purple bat with big yellow eyes" width={192} height={192} unoptimized /></div>
    </article>
  );
}
