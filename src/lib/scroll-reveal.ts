export type RevealKind = 'guide' | 'image';

export function imageStagger(index: number) {
  return Math.min(index * 40, 120);
}

export function isBelowFirstScreen(top: number, viewportHeight: number) {
  return top >= viewportHeight;
}

type Rec = {
  el: HTMLElement;
  kind: RevealKind;
  persistKey?: string;
  onArm: () => void;
  onReveal: (delayMs: number | null) => void;
};

const drawn = new Set<string>();
const recs = new Map<HTMLElement, Rec>();
let io: IntersectionObserver | null = null;
let scrollBound = false;

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function flushVisible() {
  const images: Rec[] = [];
  for (const rec of [...recs.values()]) {
    const rect = rec.el.getBoundingClientRect();
    if (rect.top >= window.innerHeight) continue;
    if (rect.bottom <= 0) {
      finish(rec, null);
      continue;
    }
    if (rec.kind === 'image') images.push(rec);
    else finish(rec, 0);
  }
  images.forEach((rec, i) => finish(rec, imageStagger(i)));
}

function ensureIO() {
  io ??= new IntersectionObserver((entries) => {
    const images: Rec[] = [];
    for (const entry of entries) {
      const rec = recs.get(entry.target as HTMLElement);
      if (!rec) continue;
      if (!entry.isIntersecting) {
        if (entry.boundingClientRect.top < window.innerHeight) finish(rec, null);
        continue;
      }
      if (rec.kind === 'image') images.push(rec);
      else finish(rec, 0);
    }
    images.forEach((rec, i) => finish(rec, imageStagger(i)));
  });
  if (!scrollBound) {
    scrollBound = true;
    window.addEventListener('scroll', flushVisible, { capture: true, passive: true });
  }
  return io;
}

function finish(rec: Rec, delayMs: number | null) {
  if (!recs.has(rec.el)) return;
  io?.unobserve(rec.el);
  recs.delete(rec.el);
  if (rec.persistKey) drawn.add(rec.persistKey);
  rec.onReveal(delayMs);
}

export function registerReveal(
  el: HTMLElement,
  options: {
    kind: RevealKind;
    persistKey?: string;
    onArm: () => void;
    onReveal: (delayMs: number | null) => void;
  },
) {
  const rec: Rec = { el, ...options };
  const focusRoot = el.closest('a, button, article.work-card') ?? el;

  const onFocus = () => finish(rec, null);

  const stop = () => {
    io?.unobserve(el);
    recs.delete(el);
    focusRoot.removeEventListener('focusin', onFocus);
  };

  if (options.persistKey && drawn.has(options.persistKey)) {
    options.onReveal(null);
    return stop;
  }

  if (reducedMotion() || !isBelowFirstScreen(el.getBoundingClientRect().top, window.innerHeight)) {
    if (options.persistKey) drawn.add(options.persistKey);
    options.onReveal(null);
    return stop;
  }

  options.onArm();
  recs.set(el, rec);
  ensureIO().observe(el);
  focusRoot.addEventListener('focusin', onFocus);
  return stop;
}
