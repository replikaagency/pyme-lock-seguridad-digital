export function calculateRisk(webReport, emailReport, employeesStr) {
  let employees = parseInt(employeesStr, 10);
  if (isNaN(employees) || employees < 1) employees = 5; // Default to small team

  const vulnerabilities = [];
  let score = 100;

  // Evaluate Web Risks
  if (!webReport.https.passed) { 
    vulnerabilities.push({ impact: 'High', category: 'Web', title: 'Missing HTTPS Encryption', description: webReport.https.message }); 
    score -= 30; 
  }
  if (!webReport.csp.passed) { 
    vulnerabilities.push({ impact: 'Medium', category: 'Web', title: 'No Content Security Policy', description: webReport.csp.message }); 
    score -= 15; 
  }
  if (!webReport.hsts.passed) { 
    vulnerabilities.push({ impact: 'Medium', category: 'Web', title: 'No HSTS Header', description: webReport.hsts.message }); 
    score -= 10; 
  }
  if (!webReport.xFrame.passed) { 
    vulnerabilities.push({ impact: 'Medium', category: 'Web', title: 'Clickjacking Risk', description: webReport.xFrame.message }); 
    score -= 10; 
  }
  if (!webReport.cookies.passed) { 
    vulnerabilities.push({ impact: 'Medium', category: 'Web', title: 'Insecure Cookies', description: webReport.cookies.message }); 
    score -= 5; 
  }

  // Evaluate Email Risks
  if (!emailReport.spf.passed) { 
    vulnerabilities.push({ impact: 'High', category: 'Email', title: 'Email Spoofing Risk', description: emailReport.spf.message }); 
    score -= 30; 
  }
  if (!emailReport.dmarc.passed) { 
    vulnerabilities.push({ impact: 'High', category: 'Email', title: 'Impersonation Risk', description: emailReport.dmarc.message }); 
    score -= 20; 
  }

  if (score < 0) score = 0;

  let riskLevel = 'Low';
  let riskMultiplier = 0.05; // 5% baseline risk of adverse event
  
  if (score < 50) { 
    riskLevel = 'High'; 
    riskMultiplier = 0.25; // 25% chance of significant event
  } else if (score < 80) { 
    riskLevel = 'Medium'; 
    riskMultiplier = 0.12; // 12%
  }

  // Financial impact calculation
  // SME breach cost estimate: e.g., €2500 per employee baseline exposure
  const baselineExposure = employees * 2500;
  const estimatedImpact = Math.round(baselineExposure * riskMultiplier);

  // Formulate Actionable Recommendations (prioritized based on impact)
  const actions = [];
  if (!emailReport.spf.passed) actions.push("Create an SPF TXT record in your domain's DNS to prevent your company's emails from being spoofed.");
  if (!webReport.https.passed) actions.push("Immediately install an SSL/TLS certificate to encrypt user data in transit.");
  if (!emailReport.dmarc.passed && emailReport.spf.passed) actions.push("Add a DMARC policy to definitively stop attackers from impersonating your executive team.");
  if (!webReport.csp.passed) actions.push("Implement a Content Security Policy (CSP) header to protect your website against Cross-Site Scripting (XSS).");
  if (!webReport.xFrame.passed) actions.push("Add an X-Frame-Options header (SAMEORIGIN or DENY) to stop attackers from using your site in invisible iframes (Clickjacking).");

  if (actions.length === 0) {
    actions.push("Your baseline security is excellent. Consider continuous monitoring and staff training.");
  }

  return {
    riskLevel,
    score,
    financialImpact: estimatedImpact,
    vulnerabilities,
    recommendedActions: actions
  };
}
