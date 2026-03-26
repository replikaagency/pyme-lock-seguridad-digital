'use client';
import { useState } from 'react';
import ScannerForm from '@/components/ScannerForm';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanType, setScanType] = useState('live');
  const [result, setResult] = useState(null);

  const handleScanStart = () => {
    setIsScanning(true);
    setScanType('live');
    setResult(null);
  };

  const handleScanComplete = (data) => {
    setIsScanning(false);
    setResult(data);
  };

  const handleDemoPlay = async (demoKey = 'highRisk') => {
    setIsScanning(true);
    setScanType('demo');
    setResult(null);
    try {
      await new Promise(r => setTimeout(r, 800)); 
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ demoMode: demoKey }) 
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ error: 'Fallo al procesar el entorno de demostración.' });
    }
    setIsScanning(false);
  };

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '6rem 0' }} className="container">
      
      {!result && !isScanning && (
        <div className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: '4.5rem', maxWidth: '780px' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 500, marginBottom: '1.25rem', lineHeight: 1.1, color: 'var(--text-primary)', letterSpacing: '-0.04em' }}>
            Evaluación inicial de exposición perimetral y prácticas internas
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.5, maxWidth: '680px', margin: '0 auto' }}>
            Evaluamos tu configuración pública visible y varios controles internos declarados por tu equipo para dimensionar la debilidad estructural básica. Este resultado no sustituye una auditoría técnica completa ni un pentest profesional.
          </p>
        </div>
      )}

      <div style={{ width: '100%' }}>
        {isScanning ? (
          <div className="glass-panel animate-fade-in-up" style={{ padding: '3.5rem', textAlign: 'center', maxWidth: '440px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 400, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              {scanType === 'live' ? 'Analizando postura perimetral y de correo...' : 'Calculando exposición...'}
            </h2>
            <div style={{ width: '100%', height: '2px', background: 'var(--border)', overflow: 'hidden', borderRadius: '2px' }}>
              <div style={{ width: '30%', height: '100%', background: 'var(--text-secondary)', animation: 'slide 1.5s infinite ease-in-out' }}></div>
            </div>
            <style jsx>{`
              @keyframes slide {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(350%); }
              }
            `}</style>
          </div>
        ) : result ? (
          <Dashboard result={result} onReset={() => setResult(null)} />
        ) : (
          <ScannerForm 
             onScanStart={handleScanStart} 
             onScanComplete={handleScanComplete}
             onDemoPlay={() => handleDemoPlay('highRisk')}
          />
        )}
      </div>

      {!result && !isScanning && (
        <div className="animate-fade-in-up delay-200" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2.5rem', marginTop: '6rem', maxWidth: '850px', width: '100%', borderTop: '1px solid var(--border)', paddingTop: '4rem' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 500, marginBottom: '0.85rem', color: 'var(--text-primary)' }}>Qué analiza</h3>
            <ul style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, paddingLeft: '1.25rem' }}>
              <li style={{marginBottom: '0.35rem'}}>Comprobación de dominios públicos</li>
              <li style={{marginBottom: '0.35rem'}}>Alineación de controles operativos</li>
              <li style={{marginBottom: '0.35rem'}}>Ponderación del impacto financiero</li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 500, marginBottom: '0.85rem', color: 'var(--text-primary)' }}>Para quién está pensado</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>Diseñado exclusivamente para directivos de pymes o pequeños negocios que necesitan conocer la realidad estructural de sus defensas de nivel 1.</p>
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 500, marginBottom: '0.85rem', color: 'var(--text-primary)' }}>Por qué es crítico</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>Las organizaciones pequeñas a menudo asumen estar protegidas hasta que la interrupción de un ataque cibernético provoca pérdidas tangibles prolongadas.</p>
          </div>
        </div>
      )}
    </main>
  );
}
