// The cave on the home page, drawn in the ArcX9 colours: level 4 of the game. A squeak lights the walls it
// touches, wakes the monsters it touches, and then the bat flies on.
const map = [
  '#############', '#P....#.....#', '#.###.#.###.#', '#.....#...#M#',
  '#.###.###.#.#', '#...#....M#.#', '###.###.###.#', '#...#...#K..#',
  '#.#.#.###.###', '#...#E..#.#.#', '#.#####.#.#.#', '#.......#.#.#',
  '#.#######.#.#', '#...........#', '#############',
];
const width = map[0].length, height = map.length;
const speed = 9, range = 7, glow = 4.5;
type Point = { x: number; y: number };
const solid = (x: number, y: number) => map[y]?.[x] === undefined || map[y][x] === '#';

const find = (letter: string): Point[] => map.flatMap((row, y) =>
  [...row].flatMap((tile, x) => (tile === letter ? [{ x, y }] : [])));

function pathBetween(from: Point, to: Point) {
  const key = (p: Point) => p.y * width + p.x;
  const cameFrom = new Map<number, Point | null>([[key(from), null]]);
  const queue = [from];
  for (const p of queue) {
    if (key(p) === key(to)) break;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const next = { x: p.x + dx, y: p.y + dy };
      if (solid(next.x, next.y) || cameFrom.has(key(next))) continue;
      cameFrom.set(key(next), p);
      queue.push(next);
    }
  }
  const path: Point[] = [];
  for (let p: Point | null | undefined = to; p; p = cameFrom.get(key(p))) path.unshift(p);
  return path.slice(1);
}

const [start] = find('P'), [crystal] = find('K'), [exit] = find('E');
const route = [
  ...pathBetween(start, crystal), ...pathBetween(crystal, exit), ...pathBetween(exit, start),
];

/** Runs the cave on a canvas until `stop` is called. */
export function startCave(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const monsters = find('M').map((home) => ({ ...home, wokenAt: -99 }));
  // Begins close enough to a monster for the first squeak to wake it.
  let step = 16;
  const bat = { ...route[step - 1], left: false };
  let flyTo = step, last = 0, frame = 0, visible = true;
  let squeaks: (Point & { t: number })[] = [];
  const now = () => performance.now() / 1000;

  function squeak() {
    const t = now();
    if (squeaks.length && t - squeaks[squeaks.length - 1].t < 0.9) return;
    squeaks = [...squeaks.filter((s) => t - s.t < 7), { x: bat.x, y: bat.y, t }];
    for (const m of monsters) {
      const d = Math.hypot(m.x - bat.x, m.y - bat.y);
      if (d < range) m.wokenAt = t + d / speed;
    }
    flyTo = step + 5;
    if (still.matches) queue();
  }

  /** How brightly a place is lit, from 0 to 1. */
  function light(x: number, y: number, t: number) {
    if (still.matches) return 0.6;
    let best = 0;
    for (const s of squeaks) {
      const d = Math.hypot(x - s.x, y - s.y);
      const age = t - s.t - d / speed;
      if (d < range && age > 0) best = Math.max(best, (1 - age / glow) * (1 - (d / range) ** 4));
    }
    return best;
  }

  function moveBat(seconds: number) {
    let left = seconds * 3.4;
    while (left > 0 && step < flyTo) {
      const to = route[step % route.length];
      const dx = to.x - bat.x, dy = to.y - bat.y, d = Math.hypot(dx, dy);
      if (dx) bat.left = dx < 0;
      const go = Math.min(left, d);
      if (d > 0) { bat.x += (dx / d) * go; bat.y += (dy / d) * go; }
      left -= go;
      if (go === d) { bat.x = to.x; bat.y = to.y; step++; }
    }
  }

  function drawWalls(t: number) {
    ctx.lineCap = 'round';
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      if (!solid(x, y)) continue;
      const lit = Math.max(light(x, y, t), 0.07);
      ctx.fillStyle = `rgb(${10 + 44 * lit}, ${12 + 34 * lit}, ${24 + 84 * lit})`;
      ctx.fillRect(x - 0.51, y - 0.51, 1.02, 1.02);
    }
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      if (!solid(x, y)) continue;
      const lit = Math.max(light(x, y, t), 0.07);
      ctx.strokeStyle = `rgba(185, 166, 255, ${lit * lit})`;
      ctx.lineWidth = 0.09;
      ctx.beginPath();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (map[y + dy]?.[x + dx] === undefined || solid(x + dx, y + dy)) continue;
        ctx.moveTo(x + dx / 2 - dy / 2, y + dy / 2 - dx / 2);
        ctx.lineTo(x + dx / 2 + dy / 2, y + dy / 2 + dx / 2);
      }
      ctx.stroke();
    }
  }

  function at(x: number, y: number, size: number, paint: () => void) {
    ctx.save(); ctx.translate(x, y); ctx.scale(size, size); paint(); ctx.restore();
  }
  function shape(color: string, path: () => void) {
    ctx.fillStyle = color; ctx.beginPath(); path(); ctx.fill();
  }

  function drawMonster(m: (typeof monsters)[number], t: number) {
    const awake = t > m.wokenAt && t < m.wokenAt + 4;
    const seen = Math.max(light(m.x, m.y, t), awake ? 0.35 : 0);
    if (seen < 0.02) return;
    at(m.x, m.y, 0.44, () => {
      ctx.globalAlpha = seen;
      shape('#8f2f3f', () => {
        ctx.moveTo(-0.95, 0.8);
        for (let i = 0; i <= 10; i++) {
          const a = Math.PI + (i * Math.PI) / 10, r = i % 2 ? 1.02 : 0.82;
          ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r + 0.1);
        }
        ctx.lineTo(0.95, 0.8);
        for (let i = 4; i >= -4; i--) ctx.lineTo(i * 0.22, i % 2 ? 0.8 : 0.62);
      });
      if (awake) ctx.globalAlpha = 1;
      for (const x of [-0.35, 0.35]) {
        if (awake) {
          shape('#ff5d4d', () => ctx.arc(x, -0.12, 0.27, 0, 7));
          shape('#ffe9b0', () => ctx.arc(x, -0.12, 0.11, 0, 7));
        } else {
          ctx.strokeStyle = '#0b0d1c'; ctx.lineWidth = 0.09;
          ctx.beginPath(); ctx.arc(x, -0.15, 0.2, 0.2, Math.PI - 0.2); ctx.stroke();
        }
      }
    });
  }

  function drawCrystal(t: number) {
    const glowing = 0.75 + Math.sin(t * 2) * 0.12;
    at(crystal.x, crystal.y, 0.36, () => {
      ctx.globalAlpha = glowing;
      shape('#6bd4ef', () => { ctx.moveTo(0, -1); ctx.lineTo(0.65, -0.2); ctx.lineTo(0, 1); ctx.lineTo(-0.65, -0.2); });
      shape('#d6f6ff', () => { ctx.moveTo(0, -1); ctx.lineTo(0.1, -0.2); ctx.lineTo(0, 1); ctx.lineTo(-0.65, -0.2); });
    });
  }

  function drawBat(t: number) {
    const flap = still.matches ? 0 : Math.sin(t * 14) * 0.35;
    at(bat.x, bat.y, 0.52, () => {
      if (bat.left) ctx.scale(-1, 1);
      for (const s of [-1, 1]) shape('#6d4fe0', () => {
        ctx.moveTo(s * 0.2, -0.15);
        ctx.quadraticCurveTo(s * 0.8, -0.85 - flap, s * 1.3, -0.3 - flap);
        ctx.quadraticCurveTo(s, -0.05, s * 0.95, 0.3 - flap * 0.4);
        ctx.quadraticCurveTo(s * 0.7, 0.05, s * 0.5, 0.42);
        ctx.quadraticCurveTo(s * 0.3, 0.15, 0, 0.3);
      });
      for (const s of [-1, 1]) {
        shape('#b9a6ff', () => { ctx.moveTo(s * 0.45, -0.2); ctx.quadraticCurveTo(s * 0.62, -0.7, s * 0.46, -1); ctx.quadraticCurveTo(s * 0.16, -0.8, s * 0.02, -0.45); });
        shape('#6d4fe0', () => { ctx.moveTo(s * 0.4, -0.42); ctx.quadraticCurveTo(s * 0.5, -0.7, s * 0.42, -0.85); ctx.quadraticCurveTo(s * 0.24, -0.7, s * 0.16, -0.45); });
      }
      shape('#b9a6ff', () => ctx.ellipse(0, 0, 0.5, 0.52, 0, 0, 7));
      shape('#9278fa', () => ctx.ellipse(0, 0.3, 0.3, 0.18, 0, 0, 7));
      for (const x of [-0.13, 0.27]) {
        shape('#0b0d1c', () => ctx.arc(x, -0.05, 0.12, 0, 7));
        shape('#fff', () => ctx.arc(x + 0.03, -0.1, 0.045, 0, 7));
      }
    });
  }

  function draw() {
    const t = now();
    // Keeps the cave alive while nobody presses anything.
    if (!still.matches && t - squeaks[squeaks.length - 1].t > 6.5) squeak();
    moveBat(still.matches ? 99 : Math.min(t - last, 0.05));
    last = t;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const scale = Math.min(w / width, h / height);
    ctx.setTransform(scale, 0, 0, scale, (w - scale * width) / 2 + scale / 2, (h - scale * height) / 2 + scale / 2);
    ctx.clearRect(-width, -height, width * 3, height * 3);
    drawWalls(t);
    at(exit.x, exit.y, 1, () => {
      ctx.globalAlpha = Math.max(light(exit.x, exit.y, t), 0.25);
      shape('#2c6f8c', () => { ctx.arc(0, -0.05, 0.36, Math.PI, 0); ctx.lineTo(0.36, 0.48); ctx.lineTo(-0.36, 0.48); });
    });
    drawCrystal(t);
    for (const m of monsters) drawMonster(m, t);
    if (!still.matches) for (const s of squeaks) {
      // A squeak made during this very frame is a moment newer than t.
      const r = Math.max(0, t - s.t) * speed;
      if (r > range) continue;
      ctx.strokeStyle = `rgba(185, 166, 255, ${1 - r / range})`;
      ctx.lineWidth = 0.12;
      ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, 7); ctx.stroke();
    }
    drawBat(t);
    if (!still.matches && visible) queue();
  }

  function queue() {
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; draw(); });
  }

  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) queue(); });
  observer.observe(canvas);
  addEventListener('resize', queue);
  still.addEventListener('change', queue);
  squeak();
  queue();

  return {
    squeak,
    stop() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener('resize', queue);
      still.removeEventListener('change', queue);
    },
  };
}
