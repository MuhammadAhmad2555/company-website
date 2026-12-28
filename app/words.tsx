/** Splits text into masked words for the staggered headline reveal. */
export default function Words({ text, start, className = '' }: { text: string; start: number; className?: string }) {
  const words = text.split(' ');
  return <>{words.map((word, i) => <span key={`${word}-${i}`}><span className={`word ${className}`.trim()}><span style={{ '--i': start + i } as React.CSSProperties}>{word}</span></span>{i < words.length - 1 ? ' ' : ''}</span>)}</>;
}
