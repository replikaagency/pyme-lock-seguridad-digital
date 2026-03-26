export function calculateRisk(web, dns, posture, webProfile = 'informativa') {
  let findings = [];
  
  const maxWeb = 30;
  const maxEmail = 25;
  const maxInternal = 30;
  const maxRecovery = 15;

  let webScore = maxWeb;
  let emailScore = maxEmail;
  let internalScore = maxInternal;
  let recoveryScore = maxRecovery;

  let hasHttps = false;
  let representsSslFailure = false;

  // --- WEB EVALUATION ---
  if (!web.reachable.value) {
    findings.push({
      id: "web-unreachable", title: "Sitio web inaccesible", category: "Seguridad Web", severity: "Alto", status: "not_verified",
      explanation: "No se ha podido contactar con el servidor web para realizar comprobaciones HTTPS.", evidence: "Timeouts de red persistentes.",
      businessImpact: "Pérdida de disponibilidad web confirmada o bloqueo de red corporativa activo.", recommendation: "Verificar la resolución DNS y enrutamiento.",
      difficulty: "Medio", priority: 1
    });
    webScore = 0;
  } else {
    hasHttps = web.https.value || web.redirectedToHttps.value;
    const isSslValid = web.sslValid?.value === true;

    if (!hasHttps || !isSslValid) {
      const errStr = web.sslValid?.error || "";
      const isNetworkTimeout = errStr.includes("Timeout") || errStr.includes("ENOTFOUND") || errStr.includes("ECONNREFUSED") || errStr.includes("EHOSTUNREACH");
      
      const statusStr = isNetworkTimeout ? "not_verified" : "verified";
      representsSslFailure = true;

      findings.push({
        id: "missing-https", 
        title: !isSslValid ? `Cifrado Inválido / No Seguro (${errStr || 'Expirado'})` : "Ausencia de cifrado forzado (HTTPS)", 
        category: "Seguridad Web", 
        severity: "Alto", 
        status: statusStr,
        explanation: !isSslValid ? "El certificado SSL presentado no superó la validación estricta criptográfica." : "No se ha detectado el redireccionamiento obligatorio a HTTPS.", 
        evidence: !isSslValid ? `TLS Error: ${errStr}` : "Peticiones HTTP no redirigen.",
        businessImpact: "Las comunicaciones web carecen de cifrado de extremo a extremo garantizado y válido.", 
        recommendation: "Instalar y renovar la entidad certificadora (SSL/TLS).",
        difficulty: "Bajo", priority: 1
      });
      webScore -= 30;
    } else {
      hasHttps = true;
    }

    // Web Criticality Profile Dynamic Weighting
    let isHighCriticality = webProfile === 'panel_privado' || webProfile === 'ecommerce';
    let isMedCriticality = webProfile === 'formularios';

    if (!web.csp.value) {
      if (isHighCriticality) {
        findings.push({
          id: "missing-csp", title: "Ausencia de Política CSP Crítica", category: "Seguridad Web", severity: "Alto", status: "verified",
          explanation: "Dominio interactivo sin restricción explícita de orígenes JSP (Content-Security-Policy).", evidence: "Cabecera ausente.",
          businessImpact: "Exposición masiva ante ataques Cross-Site Scripting (XSS) y Skimming en pasarelas logadas.", recommendation: "Habilitar CSP restrictivo urgente.",
          difficulty: "Alto", priority: 1
        });
        webScore -= 10;
      } else if (isMedCriticality) {
        findings.push({
          id: "missing-csp", title: "Política CSP Inexistente", category: "Seguridad Web", severity: "Medio", status: "verified",
          explanation: "Falta la directiva responsable de restringir orígenes externos en el navegador.", evidence: "Cabecera ausente.",
          businessImpact: "Eleva las probabilidades técnicas de sufrir un ataque XSS en sus formularios.", recommendation: "Implementar directiva base.",
          difficulty: "Medio", priority: 2
        });
        webScore -= 5;
      }
    }

    if (!web.xFrameOptions.value) {
      if (isHighCriticality) {
        findings.push({
          id: "missing-xframe", title: "Vulnerabilidad estructural Clickjacking", category: "Seguridad Web", severity: "Alto", status: "verified",
          explanation: "Un portal logado susceptible a ser encuadrado vía Iframe.", evidence: "Sin reglas X-Frame-Options o frame-ancestors.",
          businessImpact: "Permite suplantaciones visuales complejas para secuestrar clics autenticados.", recommendation: "Incluir X-Frame-Options: SAMEORIGIN.",
          difficulty: "Bajo", priority: 2
        });
        webScore -= 6;
      } else if (isMedCriticality) {
        findings.push({
          id: "missing-xframe", title: "Cabeceras de integración web ausentes", category: "Seguridad Web", severity: "Bajo", status: "verified",
          explanation: "El sitio puede incluirse íntegramente en recursos web ajenos.", evidence: "Sin reglas X-Frame-Options.",
          businessImpact: "Incrementa ligeramente la exposición ante phishing o clonados visuales.", recommendation: "Denegar iframes incondicionalmente.",
          difficulty: "Bajo", priority: 3
        });
        webScore -= 2;
      }
    }
    
    if (!web.cookiesSecure.value) {
      if (isHighCriticality || isMedCriticality) {
        findings.push({
          id: "insecure-cookies", title: "Sesiones vulnerables sin etiqueta protectora", category: "Seguridad Web", severity: "Medio", status: "verified",
          explanation: "Los tokens en navegador no se anclan estáticamente a canales criptográficos.", evidence: "Set-Cookie carece de sufijos Secure y HttpOnly.",
          businessImpact: "Tesis de secuestro de sesión factible en interceptaciones locales o perimetrales.", recommendation: "Activar flags Secure explícitos en backend.",
          difficulty: "Bajo", priority: 2
        });
        webScore -= 5;
      }
    }
  }
  
  webScore = Math.max(0, webScore);

  let hasSpf = false;
  let hasDmarc = false;

  // --- EMAIL EVALUATION ---
  if (!dns.spf.value) {
    findings.push({
      id: "missing-spf", title: "Registro SPF inexistente", category: "Seguridad de Correo", severity: "Alto", status: "verified",
      explanation: "No existe una lista técnica de servidores autorizados de correo.", evidence: "No se encontró un registro configurado v=spf1.",
      businessImpact: "El dominio carece de restricciones nativas frente a la falsificación de identidad del correo.", recommendation: "Configurar un registro SPF enumerando sus emisores corporativos.",
      difficulty: "Bajo", priority: 1
    });
    emailScore -= 15;
  } else {
    hasSpf = true;
    if (!dns.spf.strict) {
      findings.push({
        id: "weak-spf", title: "Validación SPF en estado permisivo", category: "Seguridad de Correo", severity: "Bajo", status: "verified",
        explanation: "La directiva permite la validación neutral de receptores ilegítimos.", evidence: `Configuración observada: ${dns.spf.record}`,
        businessImpact: "Ciertos emisores maliciosos pueden sortear parcialmente el antispam.", recommendation: "Sustituir la directiva de finalización a estricta (-all).",
        difficulty: "Medio", priority: 3
      });
      emailScore -= 2;
    }
  }

  if (!dns.dmarc.value) {
    findings.push({
      id: "missing-dmarc", title: "Ausencia de política DMARC", category: "Seguridad de Correo", severity: "Alto", status: "verified",
      explanation: "No se publican normas restrictivas que orienten a los servidores globales sobre como tratar fraudes que envíen a nuestro nombre.", evidence: "No se encontró el registro _dmarc.",
      businessImpact: "Campañas perjudiciales de phishing usurpando el nombre de su dominio lograrán una entregabilidad altísima.", recommendation: "Publicar un registro de monitorización DMARC.",
      difficulty: "Bajo", priority: 1
    });
    emailScore -= 10;
  } else {
    hasDmarc = true;
    if (dns.dmarc.policy === 'none') {
      findings.push({
        id: "monitoring-dmarc", title: "DMARC sin política de cuarentena interactiva", category: "Seguridad de Correo", severity: "Medio", status: "verified",
        explanation: "La regla pasiva (p=none) únicamente reporta suplantaciones confirmadas pero no ordena su rechazo en la bandeja.", evidence: "Detectada política pasiva.",
        businessImpact: "Organizaciones expuestas reciben correos falsos sistemáticamente sin penalización directa al emisor.", recommendation: "Forzar directiva p=quarantine o superior.",
        difficulty: "Medio", priority: 2
      });
      emailScore -= 5;
    }
  }
  emailScore = Math.max(0, emailScore);

  let hasBackups = false;
  let has2Fa = false;

  // --- INTERNAL POSTURE & RECOVERY EVALUATION ---
  const evaluateAnswer = (check, penaltyHigh, penaltyMed) => {
    let scoreDrop = 0;
    const isBad = check.reverse ? check.answer === 'yes' : check.answer === 'no';
    const isPartial = check.reverse ? false : check.answer === 'partial'; 
    const isUnknown = check.answer === 'no_sabe';

    if (check.id === 'backups' && (check.answer === 'yes' || check.answer === 'partial')) hasBackups = true;
    if (check.id === 'twoFactor' && (check.answer === 'yes' || check.answer === 'partial')) has2Fa = true;

    if (isBad) scoreDrop = check.impact === 'high' ? penaltyHigh : penaltyMed;
    else if (isPartial) scoreDrop = (check.impact === 'high' ? penaltyHigh : penaltyMed) * 0.5;
    else if (isUnknown) scoreDrop = (check.impact === 'high' ? penaltyHigh : penaltyMed) * 0.5; 

    if (scoreDrop > 0) {
      let explanationStr = '';
      if (isUnknown) explanationStr = `Incertidumbre declarada en los despliegues de ${check.title}.`;
      else if (isPartial) explanationStr = `Control implementado subóptimamente respecto a ${check.title}.`;
      else explanationStr = `Inexistencias confirmadas operativamente de medidas para ${check.title}.`;

      findings.push({
        id: `posture-${check.id}`, 
        title: `Deficiencia estructural: ${check.title}`, 
        category: check.id === 'backups' ? 'Recuperación' : 'Prácticas Internas',
        severity: check.impact === 'high' ? 'Alto' : 'Medio', 
        status: "user_reported",
        explanation: explanationStr,
        evidence: `Valoración subjetiva de negocio: "${check.answer}"`, 
        businessImpact: "Existen carencias operacionales confirmadas que exacerban radicalmente el impacto eventual ante infecciones o robos casuales.",
        recommendation: `Instaurar garantías técnicas auditables para ${check.title}.`, 
        difficulty: "Medio", 
        priority: check.impact === 'high' ? 1 : 2
      });
    }
    return scoreDrop;
  };

  posture.checks.forEach(check => {
    if (check.id === 'backups') {
      recoveryScore -= evaluateAnswer(check, 15, 5);
    } else {
      internalScore -= evaluateAnswer(check, 7, 3);
    }
  });

  internalScore = Math.max(0, internalScore);
  recoveryScore = Math.max(0, recoveryScore);

  let rawTotalScore = Math.round(webScore + emailScore + internalScore + recoveryScore);
  
  // LOGIC CAPPING OVERRIDES
  const caps = [];
  if (representsSslFailure || !hasHttps || (!web.reachable.value)) caps.push(40);
  if (!hasBackups) caps.push(45);
  if (!has2Fa) caps.push(55);
  if (!hasSpf && !hasDmarc) caps.push(55);

  const totalScore = caps.length > 0 ? Math.min(rawTotalScore, ...caps) : rawTotalScore;
  
  let severity = 'Bajo';
  if (totalScore <= 25) severity = 'Crítico';
  else if (totalScore <= 50) severity = 'Alto';
  else if (totalScore <= 75) severity = 'Medio';

  return {
    score: { total: totalScore, severity, confidence: "High" },
    categories: [
      { name: "Seguridad Web", score: Math.round(webScore), max: maxWeb },
      { name: "Seguridad de Correo", score: Math.round(emailScore), max: maxEmail },
      { name: "Prácticas Internas", score: Math.round(internalScore), max: maxInternal },
      { name: "Recuperación", score: Math.round(recoveryScore), max: maxRecovery }
    ],
    findings
  };
}
