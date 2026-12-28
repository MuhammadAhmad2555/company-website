// The dev server serves the game sites at the same names on localhost. For server components only.
const address = (host: string) => process.env.NODE_ENV === 'development'
  ? `http://${host}.localhost:${process.env.PORT ?? 3000}`
  : `https://${host}.arcx9.com`;

export const gamesUrl = address('games');
export const squeakyBatUrl = address('squeakybat.games');
