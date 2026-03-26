'use client';
import { useEffect, useState } from 'react';

export default function ScoreCard({ score, impact, categories, findings }) {
  const [displayScore, setDisplayScore] = useState(0);

  // Animate score robustly based on confirmed value
  useEffect(() => {
    let start = 0;
    const end = score.total;
    const durationFade = 800; // ms
    const startTime = performance.now();

    const animateNum = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / durationFade, 1);
      
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setDisplayScore(Math.floor(easeProgress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animateNum);
      } else {
        setDisplayScore(end);
      }
    };
    
    requestAnimationFrame(animateNum);
  }, [score.total]);

  // Derive business meaning bullets filtering only verified & high severity issues
  const validSeverities = ['Crítico', 'Alto'];
  const validStatuses = ['verified', 'user_reported'];
  
  const businessBullets = findings
    .filter(f => validSeverities.includes(f.severity) && validStatuses.includes(f.status))
    .slice(0, 3)
    .map(f => f.businessImpact || "Existen vulnerabilidades confirmadas en los protocolos operativos.");

  const formattedLow = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(impact.low);
  const formattedHigh = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(impact.high);

  return (
    <div style={{ marginBottom: '4rem' }}>
      
      {/* SECTION 1: BIG SCORE */}
      <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '5rem', fontWeight: 500, lineHeight: 1, letterSpacing: '-0.05em', fontVariantNumeric: 'tabular-nums' }} className={`status-${score.severity.split(' ')[0]}`}>{displayScore}</h2>
          <span style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--text-secondary)' }}>/ 100</span>
        </div>
        <div style={{ fontSize: '1.15rem', fontWeight: 500, color: 'var(--text-primary)' }}>Nivel de Riesgo: {score.severity}</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Calculado en base a configuración web, correo y prácticas internas.
        </p>
      </div>

      {/* SECTION 1B: QUÉ SIGNIFICA PARA TU NEGOCIO */}
      {businessBullets.length > 0 && (
        <div className="animate-fade-in-up delay-100" style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 500, marginBottom: '1rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
            Qué significa para tu negocio
          </h3>
          <ul style={{ color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.6, paddingLeft: '1.25rem' }}>
            {businessBullets.map((bullet, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}>{bullet}</li>
            ))}
          </ul>
        </div>
      )}

      {/* SECTION 2: IMPACT */}
      <div className="animate-fade-in-up delay-200" style={{ padding: '1.75rem', border: '1px solid var(--border)', borderRadius: '8px', background: 'var(--surface)', marginBottom: '3rem' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.02em' }}>Impacto potencial estimado</div>
        <div style={{ fontSize: '1.75rem', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{formattedLow} – {formattedHigh}</div>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Estimación orientativa calculada sobre {impact.explanation}</div>
      </div>

      {/* SECTION 3: BREAKDOWN */}
      <div className="animate-fade-in-up delay-300">
        <h3 style={{ fontSize: '0.95rem', fontWeight: 500, marginBottom: '1rem', color: 'var(--text-primary)' }}>Desglose de factores</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
          {categories.map((cat, idx) => (
            <div key={idx} style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '6px', background: 'var(--surface)' }}>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{cat.name}</div>
              <div className={`status-${cat.score < cat.max * 0.5 ? 'Alto' : (cat.score < cat.max * 0.8 ? 'Medio' : 'Bajo')}`} style={{ fontSize: '1.35rem', fontWeight: 500 }}>
                {cat.score} <span style={{ fontSize: '0.85rem', fontWeight: 400, color: 'var(--text-secondary)' }}>/ {cat.max}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
