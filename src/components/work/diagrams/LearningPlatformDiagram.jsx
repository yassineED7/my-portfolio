export default function LearningPlatformDiagram() {
  return (
    <svg viewBox="0 0 340 198" className="w-full h-auto block" role="img" aria-label="License-Managed Learning Platform Architecture Diagram">
                    <defs>
                      <marker id="lms-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#6B71E3" />
                      </marker>
                    </defs>
                    <rect x="14" y="14" width="128" height="44" rx="5" fill="var(--color-background)" stroke="var(--color-border-strong)" strokeWidth="1" />
                    <text x="78" y="33" textAnchor="middle" fill="var(--color-text)" fontSize="8.5" fontFamily="Inter, sans-serif" fontWeight="600">React 19 SPA</text>
                    <text x="78" y="46" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="6.8" fontFamily="JetBrains Mono, monospace">Course &amp; Learner UI</text>
                    <line x1="142" y1="36" x2="178" y2="36" stroke="#6B71E3" strokeWidth="1.2" markerEnd="url(#lms-arrow)" />
                    <rect x="181" y="14" width="145" height="44" rx="5" fill="var(--color-background)" stroke="#6B71E3" strokeOpacity="0.55" strokeWidth="1" />
                    <text x="253" y="33" textAnchor="middle" fill="var(--color-text)" fontSize="8.5" fontFamily="Inter, sans-serif" fontWeight="600">Laravel 12 · Sanctum</text>
                    <text x="253" y="46" textAnchor="middle" fill="#6B71E3" fontSize="6.8" fontFamily="JetBrains Mono, monospace">REST API &amp; Token Auth</text>
                    <line x1="253" y1="58" x2="253" y2="79" stroke="#6B71E3" strokeWidth="1.2" markerEnd="url(#lms-arrow)" />
                    <rect x="34" y="82" width="272" height="44" rx="6" fill="var(--color-background)" stroke="#EB3D35" strokeOpacity="0.55" strokeWidth="1" />
                    <text x="170" y="101" textAnchor="middle" fill="var(--color-text)" fontSize="8.5" fontFamily="Inter, sans-serif" fontWeight="600">License Validation &amp; Entitlement Engine</text>
                    <text x="170" y="114" textAnchor="middle" fill="#EB3D35" fontSize="6.8" fontFamily="JetBrains Mono, monospace">Seat Quotas · Expiration · Access Policies</text>
                    <line x1="170" y1="126" x2="170" y2="144" stroke="#6B71E3" strokeWidth="1.2" markerEnd="url(#lms-arrow)" />
                    <rect x="54" y="147" width="232" height="38" rx="5" fill="var(--color-surface)" stroke="var(--color-border-strong)" strokeWidth="1" />
                    <text x="170" y="164" textAnchor="middle" fill="var(--color-text)" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="600">MySQL Relational Schema</text>
                    <text x="170" y="176" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="6.8" fontFamily="JetBrains Mono, monospace">Users · Licenses · Modules · Audit Logs</text>
                  </svg>
  );
}
