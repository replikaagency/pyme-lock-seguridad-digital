'use client';

export default function FindingsList({ findings }) {
  if (!findings || findings.length === 0) return null;

  const severityWeight = { 'Crítico': 4, 'Alto': 3, 'Medio': 2, 'Bajo': 1 };
  const sortedFindings = [...findings].sort((a, b) => {
    const wA = severityWeight[a.severity] || 0;
    const wB = severityWeight[b.severity] || 0;
    if (wA !== wB) return wB - wA;
    return (a.priority || 9) - (b.priority || 9);
  });

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: '400ms', animationFillMode: 'both', marginBottom: '4.5rem' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '1.5rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
        Hallazgos principales
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {sortedFindings.map((vuln) => {
          const isVerified = vuln.status === 'verified';
          const borderColor = vuln.severity === 'Crítico' || vuln.severity === 'Alto' ? 'var(--danger)' : vuln.severity === 'Medio' ? 'var(--warning)' : 'var(--success)';
          
          return (
            <div key={vuln.id} className="hover-lift" style={{ 
              padding: '1.5rem', 
              border: '1px solid var(--border)', 
              borderRadius: '8px', 
              background: 'var(--surface)',
              borderLeft: `4px solid ${borderColor}`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--text-primary)' }}>{vuln.title}</h4>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', border: '1px solid var(--border)', padding: '0.2rem 0.5rem', borderRadius: '4px', letterSpacing: '0.05em' }}>
                    {isVerified ? 'VERIFICADO' : 'INFORMADO POR USUARIO'}
                  </span>
                  <span className={`status-${vuln.severity}`} style={{ fontSize: '0.8rem', fontWeight: 500 }}>
                    {vuln.severity}
                  </span>
                </div>
              </div>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {vuln.explanation}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
