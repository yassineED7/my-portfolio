import { useEffect, useRef, useState } from 'react';

// Fade/slide a section in once. Content is never left hidden: CSS only hides
// it after `js-animate-ready` is set, and a 1.5s timer reveals everything.
export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    document.documentElement.classList.add('js-animate-ready');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );
    io.observe(el);
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return [ref, visible];
}
