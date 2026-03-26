export const demoScenarios = {
  highRisk: {
    profile: { domain: "local-tailors-shop.com", employees: 5, sector: "retail", dataType: "basicos", digitalDependency: "baja", webProfile: "informativa" },
    score: { total: 15, severity: "Crítico", confidence: "High" },
    categories: [
      { name: "Seguridad Web", score: 0, max: 30 },
      { name: "Seguridad de Correo", score: 5, max: 25 },
      { name: "Prácticas Internas", score: 10, max: 30 },
      { name: "Recuperación", score: 0, max: 15 }
    ],
    findings: [
      { id: "missing-https", title: "Ausencia de cifrado forzado (HTTPS)", category: "Seguridad Web", severity: "Alto", status: "verified", explanation: "No se ha detectado el uso obligatorio de HTTPS.", evidence: "Peticiones HTTP no redirigen.", businessImpact: "Las comunicaciones web carecen de cifrado obligatorio verificable.", recommendation: "Habilitar redireccionamiento TLS.", difficulty: "Bajo", priority: 1 },
      { id: "missing-dmarc", title: "Ausencia de política DMARC", category: "Seguridad de Correo", severity: "Alto", status: "verified", explanation: "No hay instrucciones para tratar correos maliciosos a nombre del dominio.", evidence: "Registro SPF y DMARC inexistente.", businessImpact: "Ausencia de filtros limitantes ante la falsificación del correo corporativo.", recommendation: "Publicar matriz DMARC estricta.", difficulty: "Bajo", priority: 1 },
      { id: "posture-backups", title: "Carencia operativa: Automatización de Respaldo", category: "Recuperación", severity: "Alto", status: "user_reported", explanation: "Ausencia de controles confirmados sobre salvaguardia de información vital.", evidence: "Confirmación interna negativa", businessImpact: "Complejidad operativa máxima tras corrupción o filtrado de servidor.", recommendation: "Contratar servicios de respaldo remoto.", difficulty: "Medio", priority: 1 },
      { id: "posture-twoFactor", title: "Carencia operativa: Doble Factor (2FA)", category: "Prácticas Internas", severity: "Alto", status: "user_reported", explanation: "Falta de rigor asertivo en cuentas expuestas externamente.", evidence: "Confirmación interna negativa", businessImpact: "Aumenta la exposición operativa frente a accesos mediante claves adivinadas.", recommendation: "Forzar directivas MFA.", difficulty: "Bajo", priority: 1 }
    ],
    impact: { low: 1215, typical: 4050, high: 10125, explanation: "estimación ponderada según tamaño (5 emp.), perfil de sector Retail, y sensibilidad Información Básica. Este modelo no es vinculante ni garantiza métricas absolutas." },
    remediation: {
      quickWins: [
        { title: "Cifrado ausente", action: "Instalar certificado TLS", why: "Limita intercepciones de información en tránsito libre." },
        { title: "Suplantación de Correo", action: "Limitar envío con directivas DMARC", why: "Restringe abusos reputacionales de terceros." },
        { title: "Autenticación inmadura", action: "Aplicar control 2FA genérico", why: "Dificulta notablemente el robo estándar de cuentas." }
      ],
      roadmap: [
        { id: "missing-https", title: "Encriptación de Rutas Web", category: "Seguridad Web", urgency: "Alto", effort: "Bajo", action: "Forzar enrutamiento HTTPS incondicional en backend.", whyItMatters: "Minimiza la extracción simple de paquetes web." },
        { id: "missing-dmarc", title: "Emisión Electrónica Verificada", category: "Seguridad de Correo", urgency: "Alto", effort: "Bajo", action: "Publicar validación DMARC de aislamiento o bloqueo.", whyItMatters: "Impone una defensa frente a remitentes ilegítimos." },
        { id: "posture-backups", title: "Resiliencia de Datos de Negocio", category: "Recuperación", urgency: "Alto", effort: "Medio", action: "Adoptar soluciones documentadas de recuperación remota.", whyItMatters: "Condición indispensable para resistir una parada productiva externa." }
      ]
    },
    comparison: { currentRisk: "Crítico", projectedRisk: "Medio", projectedScore: 75 },
    metadata: { scannedAt: new Date().toISOString() }
  },
  mediumRisk: {
    profile: { domain: "city-dental-clinic.com", employees: 25, sector: "salud", dataType: "sanitarios", digitalDependency: "media", webProfile: "formularios" },
    score: { total: 60, severity: "Medio", confidence: "High" },
    categories: [
      { name: "Seguridad Web", score: 25, max: 30 },
      { name: "Seguridad de Correo", score: 10, max: 25 },
      { name: "Prácticas Internas", score: 15, max: 30 },
      { name: "Recuperación", score: 10, max: 15 }
    ],
    findings: [
      { id: "missing-dmarc", title: "Ausencia de directrices DMARC", category: "Seguridad de Correo", severity: "Alto", status: "verified", explanation: "Falta configuración disuasoria en el dominio frente a emisiones fraudulentas.", evidence: "Confirmado vía DNS", businessImpact: "Correos no validados circulan libremente sin restricción aparente por parte del origen.", recommendation: "Diseñar despliegue progresivo DMARC.", difficulty: "Bajo", priority: 1 },
      { id: "posture-accessControl", title: "Carencia operativa: Acceso segmentado", category: "Prácticas Internas", severity: "Alto", status: "user_reported", explanation: "Los controles restrictivos del estado lógico son laxos o inexistentes.", evidence: "Confirmación interna negativa", businessImpact: "Exposición excesiva frente a fugas colaterales y empleados comprometidos.", recommendation: "Implantar Zero Trust nominal.", difficulty: "Medio", priority: 1 },
      { id: "missing-csp", title: "Política CSP Inexistente", category: "Seguridad Web", severity: "Medio", status: "verified", explanation: "Configuración omisas referente a carga cruzada de dependencias Javascript.", evidence: "WebPerfil interactivo sin protección", businessImpact: "Eleva la capacidad extractora de posibles ataques XSS alojados externamente.", recommendation: "Diseñar un pipeline CSP estricto.", difficulty: "Medio", priority: 2 }
    ],
    impact: { low: 19440, typical: 64800, high: 162000, explanation: "estimación ponderada según tamaño (25 emp.), perfil de Clínica de Salud (Altamente Regulado), y sensibilidad Historiales Sanitarios Críticos. Este modelo no es vinculante ni garantiza métricas absolutas." },
    remediation: {
      quickWins: [
        { title: "Verificación de correos", action: "Publicar control previo de emisor SPF/DMARC", why: "Impide engaños estandarizados sobre dominios desprotegidos." }
      ],
      roadmap: [
        { id: "missing-dmarc", title: "Filtrado Correos Ilegítimos", category: "Seguridad de Correo", urgency: "Alto", effort: "Bajo", action: "Restringir IPs ajenas al circuito oficial mediante _dmarc.", whyItMatters: "Prohibe suplantaciones en esquemas de Business Email Compromise." },
        { id: "posture-accessControl", title: "Segmentación Interna de Expedientes", category: "Prácticas Internas", urgency: "Alto", effort: "Medio", action: "Limitar permisos a nivel aplicación a personal indispensable transitorio.", whyItMatters: "Reduce drásticamente exfiltraciones directas o negligentes de historiales." },
        { id: "missing-csp", title: "Gestión Segura de Elementos Web", category: "Seguridad Web", urgency: "Medio", effort: "Medio", action: "Acotar librerías JS viables a recursos organizacionales puros.", whyItMatters: "Elimina los vectores fundamentales de inyección de código externa." }
      ]
    },
    comparison: { currentRisk: "Medio", projectedRisk: "Bajo", projectedScore: 95 },
    metadata: { scannedAt: new Date().toISOString() }
  },
  betterProtected: {
    profile: { domain: "agile-tech-agency.io", employees: 40, sector: "agencia", dataType: "clientes", digitalDependency: "alta", webProfile: "transaccional" },
    score: { total: 93, severity: "Bajo", confidence: "High" },
    categories: [
      { name: "Seguridad Web", score: 28, max: 30 },
      { name: "Seguridad de Correo", score: 25, max: 25 },
      { name: "Prácticas Internas", score: 25, max: 30 },
      { name: "Recuperación", score: 15, max: 15 }
    ],
    findings: [
      { id: "missing-xframe", title: "Cabecera Clickjacking Indefinida", category: "Seguridad Web", severity: "Bajo", status: "verified", explanation: "Las peticiones de red carecen de bloqueos contra aislamiento por IFrames.", evidence: "Sin reglas de frame-ancestors", businessImpact: "Operativa susceptible de reingresar parámetros inestables cruzados de otros portales.", recommendation: "Especificar restricciones de Iframe HTTP.", difficulty: "Bajo", priority: 3 },
      { id: "posture-passwordManager", title: "Gestión Corporativa de Contraseñas Ausente", category: "Prácticas Internas", severity: "Medio", status: "user_reported", explanation: "Inexistencia de gobernanza centralizada en la conservación segura de credenciales.", evidence: "Ausencia de directrices corporativas", businessImpact: "Aumenta la exposición operativa general ligada al almacenamiento local del usuario.", recommendation: "Ofrecer bóveda corporativa.", difficulty: "Medio", priority: 2 }
    ],
    impact: { low: 2440, typical: 8131, high: 20328, explanation: "estimación ponderada según tamaño (40 emp.), perfil Agencia Digital, y alta dependencia técnica. Este modelo no es vinculante." },
    remediation: {
      quickWins: [],
      roadmap: [
        { id: "posture-passwordManager", title: "Normalización Local de Credenciales", category: "Prácticas Internas", urgency: "Medio", effort: "Medio", action: "Integrar bóveda criptográfica con flujos de autenticación SAML.", whyItMatters: "Corrige pasivamente deficiencias por uso excesivo de claves vulnerables." },
        { id: "missing-xframe", title: "Restricción de Recursos Compartidos", category: "Seguridad Web", urgency: "Bajo", effort: "Bajo", action: "Fijar SAMEORIGIN en servidores de balanceo proxy correspondientes.", whyItMatters: "Mitiga un vector perimetral menor sin impactos adversos en operaciones primarias." }
      ]
    },
    comparison: { currentRisk: "Bajo", projectedRisk: "Bajo", projectedScore: 100 },
    metadata: { scannedAt: new Date().toISOString() }
  }
};
