export function evaluateInternalPosture(answers = {}) {
  const safeAnswer = (key) => answers?.[key] || 'no_sabe';

  const checks = [
    { id: 'twoFactor', title: 'Autenticación de Doble Factor (2FA)', answer: safeAnswer('twoFactor'), impact: 'high', reverse: false },
    { id: 'passwordsShared', title: 'Uso compartido de contraseñas', answer: safeAnswer('passwordsShared'), impact: 'medium', reverse: true },
    { id: 'backups', title: 'Copias de seguridad automatizadas', answer: safeAnswer('backups'), impact: 'high', reverse: false },
    { id: 'phishingAttempts', title: 'Intentos recientes de suplantación/phishing', answer: safeAnswer('phishingAttempts'), impact: 'medium', reverse: true },
    { id: 'passwordManager', title: 'Gestor de contraseñas corporativo', answer: safeAnswer('passwordManager'), impact: 'medium', reverse: false },
    { id: 'personalDevices', title: 'Uso de dispositivos personales (BYOD)', answer: safeAnswer('personalDevices'), impact: 'medium', reverse: true },
    { id: 'antivirus', title: 'Protección de accesos/Antivirus', answer: safeAnswer('antivirus'), impact: 'high', reverse: false },
    { id: 'accessControl', title: 'Control de acceso a datos sensibles', answer: safeAnswer('accessControl'), impact: 'high', reverse: false },
    { id: 'cyberResponsible', title: 'Responsable asignado de ciberseguridad', answer: safeAnswer('cyberResponsible'), impact: 'medium', reverse: false },
    { id: 'updates', title: 'Actualización y revisión de sistemas', answer: safeAnswer('updates'), impact: 'high', reverse: false }
  ];

  return { verified: false, checks };
}
