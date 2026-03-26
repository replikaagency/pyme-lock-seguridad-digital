'use client';

export default function ProjectionView({ comparison, currentScore, currentImpact }) {
  if (!comparison) return null;

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: '600ms', animationFillMode: 'both', marginBottom: '4rem', paddingTop: '1rem' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '1.5rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
        Proyección tras aplicar medidas
      </h3>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '0.95rem' }}>
        Implementar las acciones formativas recomendadas reducirá de forma medible la exposición estructural frente a amenazas.
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(140px, 1fr) auto minmax(140px, 1fr)', gap: '2rem', alignItems: 'center' }}>
        
        <div className="hover-lift" style={{ padding: '2rem 1.5rem', background: 'var(--surface)', borderRadius: '8px', border: '1px solid var(--border)', textAlign: 'center' }}>
          <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Riesgo Actual</span>
          <span className={`status-${comparison.currentRisk.split(' ')[0]}`} style={{ display: 'block', fontSize: '1.75rem', fontWeight: 500, margin: '0.75rem 0' }}>{comparison.currentRisk}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Métrica base: {currentScore}</span>
        </div>

        <div style={{ color: 'var(--border-highlight)' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </div>

        <div className="hover-lift" style={{ padding: '2rem 1.5rem', background: 'var(--surface)', border: '1px solid var(--border-highlight)', borderRadius: '8px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
          <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Objetivo Proyectado</span>
          <span className={`status-${comparison.projectedRisk.split(' ')[0]}`} style={{ display: 'block', fontSize: '1.75rem', fontWeight: 500, margin: '0.75rem 0' }}>{comparison.projectedRisk}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>Métrica proyectada: {comparison.projectedScore}</span>
        </div>

      </div>
    </div>
  );
}
