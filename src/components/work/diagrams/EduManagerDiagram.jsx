export default function EduManagerDiagram() {
  return (
    <svg viewBox="0 0 340 198" className="w-full h-auto block" role="img" aria-label="EduManager MVC Architecture Diagram">
                    <defs>
                      <marker id="edu-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#6B71E3" />
                      </marker>
                    </defs>
                    <rect x="20" y="14" width="300" height="40" rx="5" fill="var(--color-background)" stroke="var(--color-border-strong)" strokeWidth="1" />
                    <text x="170" y="31" textAnchor="middle" fill="var(--color-text)" fontSize="8.5" fontFamily="Inter, sans-serif" fontWeight="600">Jinja2 Templates &amp; Administrative Views</text>
                    <text x="170" y="44" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="6.8" fontFamily="JetBrains Mono, monospace">Students · Enrollments · Grade Reports</text>
                    <line x1="170" y1="54" x2="170" y2="75" stroke="#6B71E3" strokeWidth="1.2" markerEnd="url(#edu-arrow)" />
                    <rect x="20" y="78" width="300" height="46" rx="6" fill="var(--color-background)" stroke="#6B71E3" strokeOpacity="0.55" strokeWidth="1" />
                    <text x="170" y="96" textAnchor="middle" fill="var(--color-text)" fontSize="8.5" fontFamily="Inter, sans-serif" fontWeight="600">Python Flask MVC Controllers</text>
                    <text x="170" y="110" textAnchor="middle" fill="#6B71E3" fontSize="6.8" fontFamily="JetBrains Mono, monospace">Routing · GPA Calculation Engine · Validation</text>
                    <line x1="170" y1="124" x2="170" y2="144" stroke="#6B71E3" strokeWidth="1.2" markerEnd="url(#edu-arrow)" />
                    <rect x="54" y="147" width="232" height="38" rx="5" fill="var(--color-surface)" stroke="var(--color-border-strong)" strokeWidth="1" />
                    <text x="170" y="164" textAnchor="middle" fill="var(--color-text)" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="600">SQLite Relational Persistence</text>
                    <text x="170" y="176" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="6.8" fontFamily="JetBrains Mono, monospace">Normalized Academic Records</text>
                  </svg>
  );
}
