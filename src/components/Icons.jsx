const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

// ids on Sun/Moon are used by the theme-toggle CSS cross-fade in index.css
export const SunIcon = () => (
  <svg id="icon-sun" className="w-4 h-4" {...base}>
    <circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" /><path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
  </svg>
);
export const MoonIcon = () => (
  <svg id="icon-moon" className="w-4 h-4" {...base}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);
export const MenuIcon = () => (
  <svg className="w-4 h-4" {...base}>
    <line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);
export const CloseIcon = () => (
  <svg className="w-4 h-4" {...base}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
);
export const DownloadIcon = () => (
  <svg className="w-4 h-4" {...base}><path d="M12 17V3" /><path d="m6 11 6 6 6-6" /><path d="M19 21H5" /></svg>
);
export const MailIcon = () => (
  <svg className="w-4 h-4" {...base}>
    <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
export const CopyIcon = () => (
  <svg className="w-4 h-4 text-secondary-body" {...base}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);
export const ArrowUpIcon = () => (
  <svg className="w-4 h-4" {...base}><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg>
);
export const UserIcon = () => (
  <svg className="w-8 h-8 text-[#6B71E3]" {...base} strokeWidth={1.5}>
    <circle cx="12" cy="8" r="4" /><path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);
export const ImageIcon = () => (
  <svg className="w-4 h-4" {...base}>
    <rect width="18" height="18" x="3" y="3" rx="2" /><circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21" />
  </svg>
);
export const GithubIcon = () => (
  <svg className="w-4 h-4" {...base}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
