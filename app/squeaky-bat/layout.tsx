import type { Metadata } from 'next';
import './squeaky-bat.css';

const description = 'A free puzzle game about a tiny bat in a dark cave. Squeak to see, trick the monsters and escape.';

export const metadata: Metadata = {
  metadataBase: new URL('https://squeakybat.games.arcx9.com'),
  title: { default: 'Squeaky Bat', template: '%s | Squeaky Bat' },
  description,
  openGraph: { title: 'Squeaky Bat', description, siteName: 'Squeaky Bat', type: 'website' },
};

export default function SqueakyBatLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
