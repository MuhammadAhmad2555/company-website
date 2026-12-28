import type { NextConfig } from 'next';

// Each game site has its own address, served by the app folder on the right.
// On your own computer, use the same names with `localhost` instead of `arcx9.com`.
const hosts = {
  games: 'games\\.(?:arcx9\\.com|localhost)',
  squeakyBat: 'squeakybat\\.games\\.(?:arcx9\\.com|localhost)',
};
const on = (host: string) => [{ type: 'host' as const, value: host }];
const live = on('(?:.*\\.)?arcx9\\.com');

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1'],
  rewrites: async () => ({
    beforeFiles: [
      { source: '/', has: on(hosts.games), destination: '/games' },
      { source: '/', has: on(hosts.squeakyBat), destination: '/squeaky-bat' },
      { source: '/:page(privacy|terms)', has: on(hosts.squeakyBat), destination: '/squeaky-bat/:page' },
    ],
    afterFiles: [],
    fallback: [],
  }),
  // The folders themselves are not addresses: send them to the real ones.
  redirects: async () => [
    { source: '/games', has: live, destination: 'https://games.arcx9.com/', permanent: false },
    { source: '/squeaky-bat', has: live, destination: 'https://squeakybat.games.arcx9.com/', permanent: false },
    { source: '/squeaky-bat/:page(privacy|terms)', has: live, destination: 'https://squeakybat.games.arcx9.com/:page', permanent: false },
  ],
};

export default nextConfig;
