import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import start2D from './hero3d/start2D.js';
import { introIsDone, onIntroDone } from '../lib/intro.js';
import { useLang } from '../i18n/LanguageProvider.jsx';

// Phones, touch devices, low-end machines and data-saver mode get the light Canvas 2D version.
function preferLite() {
  const mq = (q) => !!window.matchMedia?.(q).matches;
  const nav = navigator;
  return (
    mq('(max-width: 768px)') ||
    mq('(pointer: coarse)') ||
    !!nav.connection?.saveData ||
    (nav.hardwareConcurrency || 8) <= 2 ||
    (nav.deviceMemory || 8) <= 2
  );
}

export default function Hero3D() {
  const wrapperRef = useRef(null);
  const { t } = useLang();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return undefined;
    const reduced = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // A fresh canvas per mount keeps React StrictMode / hot reload from reusing a stale GL context.
    const canvas = document.createElement('canvas');
    canvas.className = 'w-full h-full block';
    wrapper.appendChild(canvas);

    const s = { rotX: 0.25, rotY: -0.35, dragX: 0, dragY: 0, dragging: false, lastX: 0, lastY: 0, orbit: 0.6, spin: 0 };

    const onMove = (e) => {
      if (s.dragging) {
        s.dragY += (e.clientX - s.lastX) * 0.012;
        s.dragX += (e.clientY - s.lastY) * 0.012;
        s.lastX = e.clientX;
        s.lastY = e.clientY;
        return;
      }
      const r = wrapper.getBoundingClientRect();
      if (!r.width || !r.height) return;
      s.rotY = -0.35 + (((e.clientX - r.left) / r.width) * 2 - 1) * 0.75;
      s.rotX = 0.25 + (((e.clientY - r.top) / r.height) * 2 - 1) * 0.65;
    };
    const onDown = (e) => { s.dragging = true; s.lastX = e.clientX; s.lastY = e.clientY; };
    const onUp = () => { s.dragging = false; };

    window.addEventListener('pointermove', onMove, { passive: true });
    wrapper.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    // The sculpture grows out of the "Y.ED" intro with a quick spin.
    if (!reduced && !introIsDone()) gsap.set(wrapper, { opacity: 0, scale: 0.3 });
    const offIntro = reduced
      ? () => {}
      : onIntroDone(() => {
          s.spin = 0.2;
          gsap.to(wrapper, { opacity: 1, scale: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transform,opacity' });
        });

    // Rendering: WebGL (Three.js, downloaded on demand) or the 2D fallback.
    let stop = () => {};
    let cancelled = false;
    const run2D = () => { if (!cancelled) stop = start2D(wrapper, canvas, s, reduced); };

    if (preferLite()) {
      run2D();
    } else {
      import('./hero3d/startWebGL.js')
        .then(({ default: startWebGL }) => {
          if (cancelled) return;
          const cleanup = startWebGL(wrapper, canvas, s, reduced);
          if (cleanup) stop = cleanup;
          else run2D();
        })
        .catch(run2D);
    }

    return () => {
      cancelled = true;
      stop();
      offIntro();
      gsap.killTweensOf(wrapper);
      window.removeEventListener('pointermove', onMove);
      wrapper.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] mx-auto cursor-grab active:cursor-grabbing"
      title={t.hero.sculptureHint}
    />
  );
}
