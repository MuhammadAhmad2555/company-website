import type { Metadata } from 'next';
import { contactEmail, developer } from '../site';
import Shell from '../shell';

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'The terms for playing Squeaky Bat.',
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  return <Shell path="/terms">
    <article className="shell sb-legal">
      <h1>Terms of use</h1>
      <p className="sb-date">Last updated: 28 December 2026</p>
      <section>
      <h2>Agreement</h2>
      <p>These terms are between you and {developer} (“we”). By playing Squeaky Bat, you agree to them. If you do not agree, please do not use the game.</p>
      </section>
      <section>
      <h2>Who can play</h2>
      <p>The game is made for people aged 13 and over. If you are not yet an adult where you live, please ask a parent or guardian to read these terms with you.</p>
      </section>
      <section>
      <h2>Using the game</h2>
      <p>You may install and play Squeaky Bat for your own personal enjoyment. Please do not:</p>
      <ul>
        <li>copy, sell or publish the game or its parts as your own</li>
        <li>change the game and share the changed version</li>
        <li>use automatic tools to watch or tap ads</li>
        <li>use the game in a way that breaks the law</li>
      </ul>
      <p>Where the law gives you a right to do any of these things, these terms do not take it away. Parts made by others, such as the fonts, keep their own licences. You can read them in the game, under Settings, Credits.</p>
      </section>
      <section>
      <h2>Ads and rewards</h2>
      <p>The game is free and is paid for by ads. Some ads are optional and give a reward, such as a super echo or a second chance. The reward is given when the ad has been watched long enough. Rewards work only inside the game and have no money value. We cannot promise that an ad is always available.</p>
      <p>Advertisers are responsible for their own ads and for the pages they open.</p>
      </section>
      <section>
      <h2>Your progress</h2>
      <p>Your progress is saved only on your phone. We cannot bring it back if you delete the game, lose your phone or reset your progress.</p>
      </section>
      <section>
      <h2>Ownership</h2>
      <p>The game’s name, art, sounds, levels and code belong to us or to those who license them to us.</p>
      </section>
      <section>
      <h2>Changes to the game</h2>
      <p>We may update the game, change it or stop offering it.</p>
      </section>
      <section>
      <h2>Our responsibility</h2>
      <p>We work to make the game run well, but it is provided “as is”, and we cannot promise that it will always work without faults. As far as the law allows, we are not responsible for indirect losses that come from using it.</p>
      <p>Nothing in these terms limits rights that the law gives you as a consumer, or responsibility that the law does not allow us to limit.</p>
      </section>
      <section>
      <h2>Privacy</h2>
      <p>Our <a href="/privacy">privacy policy</a> explains what data is used and what you can choose.</p>
      </section>
      <section>
      <h2>Changes to these terms</h2>
      <p>If these terms change, we will publish the new version on this page and change the date at the top.</p>
      </section>
      <section>
      <h2>Contact</h2>
      <p>Questions about these terms? Write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
      </section>
    </article>
  </Shell>;
}
