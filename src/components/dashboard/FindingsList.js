'use client';
import { useState } from 'react';

export default function FindingsList({ findings }) {
  const [expandedId, setExpandedId] = useState(null);

  if (!findings || findings.length === 0) return null;

  const severityWeight = { 'Crítico': 4, 'Alto': 3, 'Medio': 2, 'Bajo': 1 };
  const sortedFindings = [...findings].sort((a, b) => {
    const wA = severityWeight[a.severity] || 0;
    const wB = severityWeight[b.severity] || 0;
    if (wA !== wB) return wB - wA;
    return (a.priority || 9) - (b.priority || 9);
  });

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: '400ms', animationFillMode: 'both', marginBottom: '4.5rem' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '1.5rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
        Hallazgos principales detectados
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {sortedFindings.map((vuln) => {
          const isVerified = vuln.status === 'verified';
          const isNetworkVerified = vuln.status === 'not_verified'; 
          const isExpanded = expandedId === vuln.id;
          const borderColor = vuln.severity === 'Crítico' || vuln.severity === 'Alto' ? 'var(--danger)' : vuln.severity === 'Medio' ? 'var(--warning)' : 'var(--success)';
          
          let displayStatus = isVerified ? 'VERIFICADO' : 'INFORMADO POR USUARIO';
          if (isNetworkVerified) displayStatus = 'NO VERIFICADO';

          return (
            <div 
              key={vuln.id} 
              className="hover-lift" 
              onClick={() => toggleExpand(vuln.id)}
              style={{ 
                padding: '1.5rem', 
                border: '1px solid var(--border)', 
                borderRadius: '8px', 
                background: 'var(--surface)',
                borderLeft: `4px solid ${borderColor}`,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--text-primary)' }}>{vuln.title}</h4>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', border: '1px solid var(--border)', padding: '0.2rem 0.5rem', borderRadius: '4px', letterSpacing: '0.05em' }}>
                    {displayStatus}
                  </span>
                  <span className={`status-${vuln.severity}`} style={{ fontSize: '0.8rem', fontWeight: 500 }}>
                    {vuln.severity}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {isExpanded ? '▲' : '▼'}
                  </span>
                </div>
              </div>
              
              <p style={{ 
                fontSize: '0.95rem', 
                color: 'var(--text-secondary)', 
                lineHeight: 1.5, 
                display: isExpanded ? 'block' : '-webkit-box', 
                WebkitLineClamp: isExpanded ? 'unset' : 2, 
                WebkitBoxOrient: 'vertical', 
                overflow: 'hidden',
                marginBottom: isExpanded ? '1rem' : 0
              }}>
                {vuln.explanation}
              </p>

              {isExpanded && (
                <div className="animate-fade-in-up" style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border)', display: 'grid', gap: '1rem', animationDuration: '0.2s' }}>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>Evidencia Técnica / Ubicación</strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontFamily: 'monospace', background: 'var(--background)', padding: '0.35rem 0.5rem', borderRadius: '4px', display: 'inline-block' }}>{vuln.evidence}</span>
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>Impacto de Negocio</strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{vuln.businessImpact}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
