import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { introIsDone, markIntroDone } from '../lib/intro.js';

const NAME = 'Yassine Ed-Daadoua';
const SEEN_KEY = 'yed-intro-seen';
const hasSeen = () => {
  try { return sessionStorage.getItem(SEEN_KEY) === '1'; } catch { return false; }
};
// Keep the first letter of each word -> Y · E · D. Everything else collapses away.
const CHARS = [...NAME].map((char, i) => ({
  char: char === ' ' ? '\u00A0' : char,
  keep: i === 0 || NAME[i - 1] === ' ' || NAME[i - 1] === '-',
}));

/**
 * Opening animation: "Yassine Ed-Daadoua" -> "Y.ED", which then flies into the
 * header logo while the page (and the 3D sculpture) appears. Click to skip.
 */
export default function Intro() {
  const [active, setActive] = useState(
    () => !introIsDone() && !hasSeen() && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );
  const bgRef = useRef(null);
  const textRef = useRef(null);
  const dotRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    if (!active) {
      markIntroDone();
      return undefined;
    }

    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* ignore */ }
    const text = textRef.current;
    const bg = bgRef.current;
    const dot = dotRef.current;
    const all = text.querySelectorAll('[data-char]');
    const drop = text.querySelectorAll('[data-drop]');
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    const dotWidth = dot.scrollWidth;

    // Where the real header logo sits (the text lands exactly on it)
    const measure = () => {
      const logo = document.querySelector('header a[href="#top"]');
      const t = text.getBoundingClientRect();
      if (!logo) return { dx: 0, dy: 0, scale: 0.3 };
      const l = logo.getBoundingClientRect();
      return {
        dx: l.left + l.width / 2 - (t.left + t.width / 2),
        dy: l.top + l.height / 2 - (t.top + t.height / 2),
        scale: l.width / t.width,
      };
    };
    let target = null;
    const getTarget = () => (target ||= measure());

    const finish = () => {
      root.style.overflow = prevOverflow;
      markIntroDone();
      setActive(false);
    };

    const tl = gsap.timeline({ onComplete: finish });
    tlRef.current = tl;
    tl.to(all, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.045 })
      .to(drop, { width: 0, opacity: 0, duration: 0.6, ease: 'power3.inOut', stagger: { each: 0.035, from: 'end' } }, '+=0.45')
      .to(dot, { width: dotWidth, opacity: 1, duration: 0.45, ease: 'power3.out' }, '<0.3')
      .addLabel('fly', '+=0.35')
      .to(text, { x: () => getTarget().dx, y: () => getTarget().dy, scale: () => getTarget().scale, duration: 0.85, ease: 'power3.inOut' }, 'fly')
      .add(markIntroDone, 'fly+=0.25') // hero content + 3D sculpture start appearing here
      .to(bg, { opacity: 0, duration: 0.7, ease: 'power2.out' }, 'fly+=0.25');

    return () => {
      tl.kill();
      root.style.overflow = prevOverflow;
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      dir="ltr"
      className="fixed inset-0 z-[100] flex items-center justify-center cursor-pointer"
      onClick={() => tlRef.current?.progress(1, false)}
      aria-hidden="true"
    >
      <div ref={bgRef} className="absolute inset-0" style={{ background: 'var(--color-background)' }} />

      <div
        ref={textRef}
        className="relative flex items-baseline whitespace-nowrap font-semibold tracking-tight text-primary-body leading-[1.15] select-none text-[clamp(28px,7.5vw,64px)]"
      >
        {CHARS.map(({ char, keep }, i) => (
          <span key={i} style={{ display: 'contents' }}>
            <span
              data-char=""
              {...(keep ? {} : { 'data-drop': '' })}
              className="inline-block overflow-hidden"
              style={{ opacity: 0, whiteSpace: 'pre', transform: 'translateY(16px)' }}
            >
              {char}
            </span>
            {i === 0 && (
              <span ref={dotRef} className="inline-block overflow-hidden text-[#EB3D35]" style={{ width: 0, opacity: 0 }}>
                .
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
