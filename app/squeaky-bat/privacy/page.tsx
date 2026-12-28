import type { Metadata } from 'next';
import { contactEmail, developer } from '../site';
import Shell from '../shell';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'What data Squeaky Bat uses, why, and what you can choose.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return <Shell path="/privacy">
    <article className="shell sb-legal">
      <h1>Privacy policy</h1>
      <p className="sb-date">Last updated: 28 December 2026</p>
      <div className="sb-short">
      <h2>In short</h2>
      <ul>
        <li>Squeaky Bat has no accounts, and we never ask for your name, email, contacts, photos or precise location.</li>
        <li>Your progress is saved on your phone, not on a server of ours.</li>
        <li>The game sends us anonymous reports about crashes and how it is played, so that we can fix and improve it.</li>
        <li>The game shows ads from Google. Google collects some data from your phone to do this.</li>
      </ul>
      </div>
      <section>
      <h2>Who we are</h2>
      <p>Squeaky Bat is made by {developer} (“we”). This policy covers the Squeaky Bat game on Android and iPhone, and this website. You can reach us at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
      </section>
      <section>
      <h2>What is saved on your phone</h2>
      <p>The game saves your unlocked levels, stars, fewest squeaks, chosen bat and settings on your phone. It also counts your wins, to decide when an ad may be shown. This saved game stays on your phone.</p>
      <p>If backups are turned on, your phone may include it in your own Google or Apple backup.</p>
      </section>
      <section>
      <h2>What we collect to improve the game</h2>
      <p>When the game is online, it sends us reports through PostHog, a company that stores them for us in the United States. They contain:</p>
      <ul>
        <li>crashes, errors and freezes</li>
        <li>how the game is used, such as screens opened, levels started, won or lost, settings changed, and ads asked for, watched or tapped</li>
        <li>the game’s version, your phone’s model and its Android or iOS version</li>
        <li>a random number that the game makes on your phone, so that we can count players without knowing who they are</li>
      </ul>
      <p>We never add your name, email or advertising ID, and we do not use these reports for advertising. PostHog also receives your IP address, as any website does. We ask it not to look up your location from it. Read <a href="https://posthog.com/privacy">PostHog’s privacy policy</a>.</p>
      <p>Where the law requires your consent, such as in Europe and the UK, nothing is sent unless you agree. If you change your mind under Settings, Privacy options, the reports stop and the random number is deleted from your phone.</p>
      </section>
      <section>
      <h2>What Google collects for ads</h2>
      <p>Ads come from Google AdMob. When the game is online, Google’s advertising software may collect and share:</p>
      <ul>
        <li>your IP address, which can show roughly where you are</li>
        <li>your phone’s advertising ID and other device or app identifiers</li>
        <li>how you use the game and its ads, such as opening the game, taps and video views</li>
        <li>technical information, such as crashes, start time and battery use</li>
      </ul>
      <p>Google uses this for advertising, analytics and preventing fraud. It is encrypted while it is sent. Google’s advertising partners may also receive data to show and measure ads.</p>
      <p>Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from apps that use its services</a> and <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.</p>
      </section>
      <section>
      <h2>Your choices about ads</h2>
      <ul>
        <li><strong>Consent.</strong> Where the law requires it, such as in Europe and the UK, the game asks for your choice before showing ads. You can change it later in the game, under Settings, Privacy options. The game plays the same whatever you choose.</li>
        <li><strong>Android.</strong> You can reset or delete your advertising ID in your phone’s settings, under Google, Ads.</li>
        <li><strong>iPhone.</strong> The game does not ask to track you across other companies’ apps, so ads do not use your iPhone’s advertising identifier.</li>
        <li><strong>Google account.</strong> You can change how ads are chosen for you in <a href="https://adssettings.google.com">Google’s ad settings</a>.</li>
        <li><strong>Offline.</strong> You can play the whole game without an internet connection.</li>
      </ul>
      </section>
      <section>
      <h2>Why this data is used</h2>
      <p>Ads pay for the game, so that it can be free. Where the law requires your consent for ads, they rely on that consent, and you can withdraw it at any time. Otherwise we rely on our legitimate interest in funding the game and keeping it free from fraud.</p>
      <p>Reports about crashes and play help us fix problems and make levels fair. They rely on your consent where the law requires it, and otherwise on our legitimate interest in a game that works well.</p>
      </section>
      <section>
      <h2>How long data is kept</h2>
      <p>Your saved game stays on your phone until you delete the app or clear its data. Reset progress, in Settings, clears your levels and stars. If your phone made a backup, you can delete that in your Google or Apple account.</p>
      <p>Deleting the app also deletes the random number used in our reports. Google decides how long it keeps advertising data, as its privacy policy explains. It may handle data in countries other than yours.</p>
      </section>
      <section>
      <h2>Your rights</h2>
      <p>Depending on where you live, you may have the right to see, correct, delete or object to the use of your data, and to complain to your data protection authority. Our reports do not say who you are, so we usually cannot find those from one player. For data held by Google, use Google’s own tools or contact Google. We will help where we can.</p>
      <p>If you email us, we use your message and address only to answer you. You can ask us to delete them.</p>
      </section>
      <section>
      <h2>Children</h2>
      <p>Squeaky Bat is made for players aged 13 and over, and is not directed at younger children. If you believe a child has sent us personal information, write to us and we will delete it.</p>
      </section>
      <section>
      <h2>This website</h2>
      <p>This website sets no cookies and has no ads or visitor tracking of ours. The company that hosts it may keep ordinary server records, such as IP addresses, for security.</p>
      </section>
      <section>
      <h2>Changes</h2>
      <p>If this policy changes, we will publish the new version on this page and change the date at the top.</p>
      </section>
    </article>
  </Shell>;
}
