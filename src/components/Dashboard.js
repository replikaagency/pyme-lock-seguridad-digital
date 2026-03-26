'use client';
import ScoreCard from './dashboard/ScoreCard';
import FindingsList from './dashboard/FindingsList';
import RemediationRoadmap from './dashboard/RemediationRoadmap';
import ProjectionView from './dashboard/ProjectionView';

export default function Dashboard({ result, onReset }) {
  if (!result || !result.data) {
    return (
      <div className="glass-panel animate-fade-in-up" style={{ padding: '2rem', textAlign: 'center', maxWidth: '440px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>Resultado incompleto</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>No se ha podido generar una evaluación completa con los datos disponibles.</p>
        <button className="btn btn-demo hover-lift" onClick={onReset} style={{ marginTop: '1.5rem', width: '100%' }}>Volver al paso anterior</button>
      </div>
    );
  }

  const { profile, score, categories, findings, impact, remediation, comparison } = result.data;
  const isPartial = result.partial === true;

  if (!profile || !score || !categories || !findings || !impact || !remediation || !comparison) {
    return (
      <div className="glass-panel animate-fade-in-up" style={{ padding: '2rem', textAlign: 'center', maxWidth: '440px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>Error de procesamiento</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>Faltan métricas necesarias para visualizar el informe con precisión.</p>
        <button className="btn btn-demo hover-lift" onClick={onReset} style={{ marginTop: '1.5rem', width: '100%' }}>Reintentar evaluación</button>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', maxWidth: '720px', margin: '0 auto', textAlign: 'left', animation: 'fadeIn 0.5s ease' }}>
      
      {isPartial && (
        <div className="animate-fade-in-up" style={{ marginBottom: '2rem', padding: '1.25rem', background: 'var(--surface)', borderLeft: '3px solid var(--warning)', borderRadius: '4px' }}>
          <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)', display: 'block', marginBottom: '0.35rem' }}>Resultado parcial</strong>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, display: 'block' }}>Algunas comprobaciones referenciadas no se han podido verificar por restricciones de red. Se muestran únicamente los resultados confirmados con certeza.</span>
        </div>
      )}

      <div className="animate-fade-in-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Postura Inicial de: <span style={{ color: 'var(--text-primary)' }}>{profile.domain}</span></h2>
        <button className="btn btn-demo hover-lift" onClick={onReset} style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem', background: 'var(--surface)' }}>Cerrar informe</button>
      </div>

      <div className="animate-fade-in-up" style={{ padding: '1.25rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px', marginBottom: '3.5rem' }}>
        <h4 style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.03em' }}>Alcance de esta evaluación</h4>
        <ul style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, paddingLeft: '1.25rem', marginBottom: 0 }}>
          <li style={{marginBottom: '0.35rem'}}>Se evalúa la configuración pública visible del dominio y del correo.</li>
          <li style={{marginBottom: '0.35rem'}}>Se incorporan prácticas internas declaradas por el usuario.</li>
          <li style={{marginBottom: '0.35rem'}}>No sustituye una auditoría técnica completa ni un pentest profesional.</li>
          <li>No analiza red interna, malware, credenciales filtradas o endpoints corporativos.</li>
        </ul>
      </div>

      <ScoreCard score={score} impact={impact} categories={categories} findings={findings} />
      <FindingsList findings={findings} />
      <RemediationRoadmap quickWins={remediation.quickWins} roadmap={remediation.roadmap} />
      <ProjectionView comparison={comparison} currentScore={score.total} currentImpact={impact} />

    </div>
  );
}
