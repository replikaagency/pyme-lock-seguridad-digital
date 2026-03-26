export function calculateFinancialImpact(employeesStr, totalScore, sectorStr = 'retail', dataTypeStr = 'basicos', digitalDependencyStr = 'media') {
  let employees = parseInt(employeesStr, 10);
  if (isNaN(employees) || employees < 1) employees = 10;

  // Base exposure mapping
  let baseValue = 1200;
  if (employees > 10) baseValue = 1800;
  if (employees > 50) baseValue = 3000;
  const rawExposure = employees * baseValue;

  const sectorMultiplier = {
    retail: 1.0,
    hosteleria: 0.9,
    agencia: 1.1,
    industrial: 1.2,
    gestoria: 1.5,
    legal: 1.6,
    salud: 1.8
  };

  const dataMultiplier = {
    basicos: 0.9,
    clientes: 1.1,
    financieros: 1.6,
    legal: 1.7,
    sanitarios: 2.0
  };

  const digitalDependencyMultiplier = {
    baja: 0.9,
    media: 1.2,
    alta: 1.6
  };

  const sMult = sectorMultiplier[sectorStr] || 1.0;
  const dMult = dataMultiplier[dataTypeStr] || 1.0;
  const depMult = digitalDependencyMultiplier[digitalDependencyStr] || 1.0;

  // Compute total multiplicative factor
  const compoundMultiplier = sMult * dMult * depMult;

  // Guardrails:
  // If compound multiplier is extremely high (e.g. salud + sanitarios + alta = 5.76), 
  // we must ensure even a "safe" score (e.g. 95) represents measurable latent risk due to regulation severity.
  // We clamp the riskFactor proportionally natively. The more regulated, the higher the minimum risk factor floor.
  
  const minRiskFloor = Math.min(0.8, 0.05 * compoundMultiplier); // E.g. at 5.76 multiplier, baseline risk factor starts at 0.28 even at score 100.
  const naturalRiskFactor = (100 - totalScore) / 100;
  
  const effectiveRiskFactor = Math.max(minRiskFloor, naturalRiskFactor);
  
  const typical = Math.round(rawExposure * compoundMultiplier * effectiveRiskFactor);
  
  // Enforce absolute min boundaries for realistic businesses
  // Minimum ~2k loss for even the smallest 1-employee microbusinesses on an interruption.
  const clampedTypical = Math.max(typical, 2000);

  const low = Math.round(clampedTypical * 0.4);
  const high = Math.round(clampedTypical * 2.2);

  const explanation = `estimación orientativa basada en escala estructural (${employees} emp.), perfil estratégico de sector, y dependencia operativa declarada.`;

  return { low, typical: clampedTypical, high, explanation };
}
