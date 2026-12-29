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
      <p className="sb-date">Last updated: 29 December 2026</p>
      <div className="sb-short">
      <h2>In short</h2>
      <ul>
        <li>Squeaky Bat has no accounts, and we never ask for your name, email, contacts, photos or precise location.</li>
        <li>Your saved levels and stars stay on your phone.</li>
        <li>The game uses PostHog for analytics. It sends PostHog, a company that stores them for us, reports about crashes and how the game is played. They carry a random number that marks your copy of the game, but not your name.</li>
        <li>The game uses Google AdMob for ads. Google collects some data from your phone to do this.</li>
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
      <h2>Data collected, why, and who receives it</h2>
      <p>These are the types of data listed in the game’s Data safety section on Google Play. The sections below explain them in more detail.</p>
      <ul>
        <li><strong>Approximate location.</strong> Roughly where you are, estimated from your IP address. The game never asks for your phone’s location. <em>Why:</em> advertising, analytics and preventing fraud. <em>Who receives it:</em> Google. PostHog receives your IP address too, but we ask it not to look up your location.</li>
        <li><strong>App activity.</strong> How you use the game and its ads, such as opening the game, taps and video views. <em>Why:</em> advertising, analytics and preventing fraud. <em>Who receives it:</em> Google and PostHog. Details of play, such as levels started, won or lost and settings changed, go only to PostHog, for analytics.</li>
        <li><strong>Crash logs.</strong> What went wrong when the game crashed. <em>Why:</em> analytics, which includes finding and fixing problems, and for Google also advertising and preventing fraud. <em>Who receives it:</em> Google and PostHog.</li>
        <li><strong>Diagnostics.</strong> Technical information, such as errors, freezes, start time, battery use, and your phone’s model and system version. <em>Why:</em> analytics, and for Google also advertising and preventing fraud. <em>Who receives it:</em> Google and PostHog.</li>
        <li><strong>Device or other IDs.</strong> Your advertising ID (on Android) and other device or app identifiers go to Google, for advertising, analytics and preventing fraud. The random install number, which the game makes on your phone, goes only to PostHog, for analytics.</li>
      </ul>
      <p>PostHog processes this data only for us. Google also uses it for its own services and may share it with its advertising partners. All of it is encrypted while it is sent.</p>
      </section>
      <section>
      <h2>What we collect to improve the game</h2>
      <p>When the game is online, it sends us analytics reports through PostHog, a company that stores and processes them for us in the United States. They contain:</p>
      <ul>
        <li><strong>gameplay events</strong>, such as screens opened, levels started, won or lost, settings changed, and ads asked for, watched or tapped</li>
        <li><strong>crashes, errors and freezes</strong>, with technical details of what went wrong</li>
        <li><strong>your phone and game</strong>: the phone’s model, its Android or iOS version and the game’s version</li>
        <li><strong>your IP address</strong>, which PostHog receives with every report and may store. We ask PostHog not to look up your location from it</li>
        <li><strong>a random install number</strong>, which the game makes on your phone. It does not say who you are, but it marks all reports from the same copy of the game</li>
      </ul>
      <p>We never add your name, email or advertising ID, and we do not use these reports for advertising. Read <a href="https://posthog.com/privacy">PostHog’s privacy policy</a>.</p>
      <p>Where the law requires consent for this, such as in Europe and the UK, the game does not send these reports at all.</p>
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
        <li><strong>iPhone.</strong> The game does not ask to track you across other companies’ apps, so ads do not use your iPhone’s advertising identifier. On iPhone, we ask Google to show only non-personalized ads.</li>
        <li><strong>Google account.</strong> You can change how ads are chosen for you in <a href="https://adssettings.google.com">Google’s ad settings</a>.</li>
        <li><strong>Offline.</strong> You can play the whole game without an internet connection.</li>
      </ul>
      </section>
      <section>
      <h2>Why this data is used</h2>
      <p>Ads pay for the game, so that it can be free. Where the law requires your consent for ads, they rely on that consent, and you can withdraw it at any time. Otherwise we rely on our legitimate interest in funding the game and keeping it free from fraud.</p>
      <p>Reports about crashes and play help us fix problems and make levels fair. We rely on our legitimate interest in a game that works well.</p>
      </section>
      <section>
      <h2>How long data is kept</h2>
      <p>Your saved game stays on your phone until you delete the app or clear its data. Reset progress, in Settings, clears your levels and stars. If your phone made a backup, you can delete that in your Google or Apple account.</p>
      <p>PostHog keeps detailed logs for 14 days, and gameplay events for 1 year. Expired events are removed in regular clean-ups, which can take up to two more months. Deleting the app deletes the install number from your phone, but not reports already sent. If your phone made a backup, installing the game again may bring the number back.</p>
      <p>Google decides how long it keeps advertising data, as its privacy policy explains. It may handle data in countries other than yours.</p>
      </section>
      <section>
      <h2>Your rights</h2>
      <p>Depending on where you live, you may have the right to see, correct, delete or object to the use of your data, and to complain to your data protection authority.</p>
      <p><strong>Reports from the game.</strong> To ask about your reports, or to have them deleted, open Settings in the game, tap your Report ID to copy it, and send it to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. That is the install number, and we cannot find your reports without it. We can delete your gameplay events. Detailed logs delete themselves as described above. To get a new number, clear the game’s data in your phone’s settings. This also clears your saved levels.</p>
      <p>For data held by Google, use Google’s own tools or contact Google. We will help where we can.</p>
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
