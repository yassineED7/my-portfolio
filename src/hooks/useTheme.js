import { useCallback } from 'react';

const STORAGE_KEY = 'yed-theme';
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function applyTheme(next) {
  const el = document.documentElement;
  if (next === 'light') el.setAttribute('data-theme', 'light');
  else el.removeAttribute('data-theme');
  try { localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('yed:themechange', { detail: { theme: next } }));
}

// Dark / light toggle with a radial View Transition wipe from the click point.
export function useTheme() {
  const toggleTheme = useCallback((e) => {
    const el = document.documentElement;
    const next = el.getAttribute('data-theme') === 'light' ? 'dark' : 'light';

    if (!document.startViewTransition || reducedMotion()) {
      applyTheme(next);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX > 0 ? e.clientX : rect.left + rect.width / 2;
    const y = e.clientY > 0 ? e.clientY : rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(() => applyTheme(next));
    transition.ready
      .then(() => {
        el.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
          { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
        );
      })
      .catch(() => {});
  }, []);

  return { toggleTheme };
}
