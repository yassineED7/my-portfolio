// Tiny shared flag so Hero / Hero3D can wait for the opening animation.
let done = false;

export const introIsDone = () => done;

export function markIntroDone() {
  if (done) return;
  done = true;
  window.dispatchEvent(new Event('yed:intro-done'));
}

// Runs fn once the intro is over (immediately if it already is). Returns an unsubscribe fn.
export function onIntroDone(fn) {
  if (done) {
    fn();
    return () => {};
  }
  const handler = () => fn();
  window.addEventListener('yed:intro-done', handler, { once: true });
  return () => window.removeEventListener('yed:intro-done', handler);
}
