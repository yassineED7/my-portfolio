// Directional arrows (→ ↗) flip automatically in right-to-left languages.
export default function Arrow({ children }) {
  return (
    <span aria-hidden="true" className="inline-block rtl:-scale-x-100">
      {children}
    </span>
  );
}
