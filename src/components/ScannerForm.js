'use client';
import { useState } from 'react';

export default function ScannerForm({ onScanStart, onScanComplete, onDemoPlay }) {
  const [domain, setDomain] = useState('');
  const [employees, setEmployees] = useState('10');
  
  // Advanced Financial Multipliers State
  const [sector, setSector] = useState('agencia');
  const [dataType, setDataType] = useState('basicos');
  const [digitalDependency, setDigitalDependency] = useState('media');
  const [webProfile, setWebProfile] = useState('informativa');

  const [loading, setLoading] = useState(false);
  
  const [answers, setAnswers] = useState({
    twoFactor: 'no_sabe', passwordsShared: 'no_sabe', backups: 'no_sabe',
    phishingAttempts: 'no_sabe', passwordManager: 'no_sabe', personalDevices: 'no_sabe',
    antivirus: 'no_sabe', accessControl: 'no_sabe', cyberResponsible: 'no_sabe', updates: 'no_sabe'
  });

  const questions = [
    { id: 'twoFactor', text: '¿Utilizas autenticación de doble factor (2FA) en los correos o panel de administración?' },
    { id: 'backups', text: '¿Dispones de copias de seguridad automatizadas y remotas (aisladas de tu red)?' },
    { id: 'passwordsShared', text: '¿Se comparten contraseñas corporativas entre los empleados o proveedores?' },
    { id: 'phishingAttempts', text: '¿Has detectado intentos recientes de suplantación de identidad o engaños por email?' },
    { id: 'passwordManager', text: '¿Tu equipo utiliza un gestor de contraseñas corporativo centralizado?' },
    { id: 'personalDevices', text: '¿Los empleados acceden a datos corporativos críticos desde dispositivos personales?' },
    { id: 'antivirus', text: '¿Disponen los equipos informáticos de protección EDR o antivirus comercial?' },
    { id: 'accessControl', text: '¿Existen controles de acceso estrictos basados en el rol (cada usuario ve solo lo suyo)?' },
    { id: 'cyberResponsible', text: '¿Existe algún responsable formal, interno o externo, de la tecnología de la empresa?' },
    { id: 'updates', text: '¿Se actualizan automáticamente los sistemas operativos de forma forzada?' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!domain) return;
    setLoading(true);
    onScanStart();
    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain, employees, sector, dataType, digitalDependency, webProfile, answers })
      });
      const data = await res.json();
      onScanComplete(data);
    } catch (err) {
      onScanComplete({ error: 'No hemos podido procesar la evaluación.' });
    }
    setLoading(false);
  };

  return (
    <div className="glass-panel animate-fade-in-up" style={{ padding: '3rem', width: '100%', maxWidth: '780px', margin: '0 auto' }}>
      <form onSubmit={handleSubmit}>
        
        {/* SECTION 1: DOMAIN & PROFILE */}
        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', color: 'var(--text-primary)' }}>1. Activo y Dimensión</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', gap: '1.25rem' }}>
            <div className="input-group">
              <label htmlFor="domain">Dominio web principal</label>
              <input id="domain" type="text" className="input-field" placeholder="ejemplo.com" value={domain} onChange={(e) => setDomain(e.target.value)} disabled={loading} required autoComplete="off" />
            </div>
            <div className="input-group">
              <label htmlFor="employees">Volumen de empleados</label>
              <select id="employees" className="input-field" value={employees} onChange={(e) => setEmployees(e.target.value)} disabled={loading}>
                <option value="5">1 - 10 empleados</option>
                <option value="25">11 - 50 empleados</option>
                <option value="100">51 - 250 empleados</option>
                <option value="500">Más de 250</option>
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 2: BUSINESS CONTEXT */}
        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', color: 'var(--text-primary)' }}>2. Contexto de Negocio</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
            <div className="input-group">
              <label htmlFor="sector">Sector de actividad</label>
              <select id="sector" className="input-field" value={sector} onChange={(e) => setSector(e.target.value)} disabled={loading}>
                <option value="retail">Comercio / Retail</option>
                <option value="hosteleria">Hostelería / Turismo</option>
                <option value="agencia">Servicios / Agencia</option>
                <option value="industrial">Industrial / Logística</option>
                <option value="gestoria">Gestoría / Consultoría</option>
                <option value="legal">Despacho Legal</option>
                <option value="salud">Clínica / Salud</option>
              </select>
            </div>
            <div className="input-group">
              <label htmlFor="dataType">Tipo de datos tratados</label>
              <select id="dataType" className="input-field" value={dataType} onChange={(e) => setDataType(e.target.value)} disabled={loading}>
                <option value="basicos">Datos básicos de contacto</option>
                <option value="clientes">Fichas completas de clientes</option>
                <option value="financieros">Información financiera / pagos</option>
                <option value="legal">Documentación legal sensible</option>
                <option value="sanitarios">Historiales médicos protegidos</option>
              </select>
            </div>
            <div className="input-group">
              <label htmlFor="digitalDependency">Dependencia tecnológica</label>
              <select id="digitalDependency" className="input-field" value={digitalDependency} onChange={(e) => setDigitalDependency(e.target.value)} disabled={loading}>
                <option value="baja">Baja (papel / presencial)</option>
                <option value="media">Media (correo / ERP básico)</option>
                <option value="alta">Alta (operativa 100% digital)</option>
              </select>
            </div>
            <div className="input-group">
              <label htmlFor="webProfile">Perfil tecnológico web</label>
              <select id="webProfile" className="input-field" value={webProfile} onChange={(e) => setWebProfile(e.target.value)} disabled={loading}>
                <option value="informativa">Web estática informativa</option>
                <option value="formularios">Web dinámica con formularios captadores</option>
                <option value="transaccional">Plataforma transaccional / Portal cliente</option>
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 3: POSTURe */}
        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', color: 'var(--text-primary)' }}>3. Evaluación de postura operativa declarada</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {questions.map(q => (
              <div key={q.id} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', alignItems: 'center', gap: '1.5rem', borderBottom: '1px solid var(--surface)', paddingBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{q.text}</span>
                <select className="input-field" style={{ padding: '0.5rem 0.75rem', fontSize: '0.9rem', width: '130px', cursor: 'pointer' }} value={answers[q.id]} onChange={(e) => setAnswers(prev => ({ ...prev, [q.id]: e.target.value }))} disabled={loading}>
                  <option value="no_sabe">No lo sé</option>
                  <option value="yes">Sí</option>
                  <option value="no">No</option>
                  <option value="partial">A medias</option>
                </select>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', paddingTop: '1rem' }}>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 1, padding: '0.85rem' }}>
            Ejecutar evaluación
          </button>
          <button type="button" className="btn btn-demo" onClick={onDemoPlay} disabled={loading} style={{ padding: '0.85rem 1.5rem' }}>
            Ver análisis Demo
          </button>
        </div>
      </form>
    </div>
  );
}
