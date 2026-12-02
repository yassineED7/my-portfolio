export default function TunisiaInvestDiagram() {
  return (
    <svg viewBox="0 0 340 198" className="w-full h-auto block" role="img" aria-label="Tunisia Invest Platform Architecture Diagram">
                    <defs>
                      <marker id="ti-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#6B71E3" />
                      </marker>
                    </defs>
                    <rect x="10" y="10" width="320" height="58" rx="6" fill="var(--color-background)" stroke="var(--color-border-strong)" strokeWidth="1" />
                    <text x="170" y="23" textAnchor="middle" fill="#6B71E3" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">Angular Client · Role-Based Workspaces</text>
                    <rect x="22" y="31" width="138" height="28" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
                    <text x="91" y="43" textAnchor="middle" fill="var(--color-text)" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="600">Investor Portal</text>
                    <text x="91" y="53" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">RxJS Reactive Streams</text>
                    <rect x="180" y="31" width="138" height="28" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
                    <text x="249" y="43" textAnchor="middle" fill="var(--color-text)" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="600">Expert Workspace</text>
                    <text x="249" y="53" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">Advisory &amp; Reviews</text>
                    <line x1="170" y1="68" x2="170" y2="85" stroke="#6B71E3" strokeWidth="1.2" markerEnd="url(#ti-arrow)" />
                    <rect x="64" y="88" width="212" height="32" rx="5" fill="var(--color-background)" stroke="#EB3D35" strokeOpacity="0.55" strokeWidth="1" />
                    <text x="170" y="102" textAnchor="middle" fill="var(--color-text)" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="600">Stateless JWT Guard &amp; RBAC Filter</text>
                    <text x="170" y="113" textAnchor="middle" fill="#EB3D35" fontSize="6.8" fontFamily="JetBrains Mono, monospace">Bearer Token · Route Guards</text>
                    <line x1="170" y1="120" x2="170" y2="137" stroke="#6B71E3" strokeWidth="1.2" markerEnd="url(#ti-arrow)" />
                    <rect x="10" y="140" width="320" height="48" rx="6" fill="var(--color-background)" stroke="#6B71E3" strokeOpacity="0.45" strokeWidth="1" />
                    <text x="170" y="155" textAnchor="middle" fill="var(--color-text)" fontSize="8.5" fontFamily="Inter, sans-serif" fontWeight="600">Spring Boot REST API Services</text>
                    <text x="170" y="171" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="7" fontFamily="JetBrains Mono, monospace">Auth Service · Domain Workflows · Relational DB</text>
                  </svg>
  );
}
