export const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';
export const getSize = (el) => [el.clientWidth || 320, el.clientHeight || 320];
export const getDpr = () => Math.min(window.devicePixelRatio || 1, 2);
