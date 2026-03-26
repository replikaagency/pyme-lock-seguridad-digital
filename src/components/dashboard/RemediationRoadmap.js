'use client';

export default function RemediationRoadmap({ quickWins, roadmap }) {
  if (!roadmap || roadmap.length === 0) return null;

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: '500ms', animationFillMode: 'both', marginBottom: '4.5rem' }}>
      
      {quickWins && quickWins.length > 0 && (
        <div style={{ marginBottom: '3.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '1.25rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
            Mejoras inmediatas
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {quickWins.map((qw, i) => (
              <div key={i} className="hover-lift" style={{ padding: '1.25rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', borderLeft: '3px solid var(--text-primary)' }}>
                <strong style={{ fontSize: '0.95rem', fontWeight: 500, display: 'block', marginBottom: '0.35rem', color: 'var(--text-primary)' }}>{qw.action}</strong>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{qw.why}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '1.25rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
          Prioridades de corrección
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {roadmap.map((item, idx) => (
            <div key={idx} className="hover-lift" style={{ 
                padding: '1.25rem', 
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                display: 'flex', 
                justifyContent: 'space-between',
                gap: '1.5rem',
                alignItems: 'center'
              }}>
              <div style={{ flex: 1 }}>
                <strong style={{ display: 'block', marginBottom: '0.25rem', fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 500 }}>{item.action}</strong>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>→ Impacto mitigado: {item.whyItMatters}</p>
              </div>
              <div style={{ paddingLeft: '1rem' }}>
                <span className="badge" style={{ fontSize: '0.75rem', background: 'var(--bg-color)', color: 'var(--text-secondary)' }}>
                  Esfuerzo: <span style={{ color: 'var(--text-primary)' }}>{item.effort === 'Low' || item.effort === 'Bajo' ? 'Bajo' : item.effort === 'Medium' || item.effort === 'Medio' ? 'Medio' : 'Alto'}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
