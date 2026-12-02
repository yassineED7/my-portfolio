import { ImageIcon } from './Icons.jsx';

/**
 * Placeholder for an image that hasn't been added yet.
 * `path`  -> where to drop the real file (shown to you while developing)
 * `label` -> what the image should be
 * children -> optional content above the label (e.g. a monogram)
 */
export default function ImagePlaceholder({ path, label, children, compact = false }) {
  const bottom = compact ? 'bottom-3' : 'bottom-10';
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label}`}
      className={`relative w-full h-full flex flex-col items-center justify-center select-none text-center ${compact ? 'p-3' : 'p-5'}`}
      style={{
        backgroundImage: 'radial-gradient(var(--color-border-strong) 1px, transparent 1px)',
        backgroundSize: '16px 16px',
      }}
    >
      <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#6B71E3] opacity-70" />
      <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#6B71E3] opacity-70" />
      <span className={`absolute ${bottom} left-3 w-3 h-3 border-b border-l border-[#6B71E3] opacity-70`} />
      <span className={`absolute ${bottom} right-3 w-3 h-3 border-b border-r border-[#6B71E3] opacity-70`} />

      {children}

      <div className="mt-3 flex flex-col items-center gap-1 px-2 py-1.5 rounded border border-dashed border-[#6B71E3]/50 text-[#6B71E3]">
        <ImageIcon />
        <span className="text-[10.5px] font-mono-meta leading-tight">{label}</span>
        <span className="text-[9.5px] font-mono-meta leading-tight text-secondary-body">{path}</span>
      </div>
    </div>
  );
}
