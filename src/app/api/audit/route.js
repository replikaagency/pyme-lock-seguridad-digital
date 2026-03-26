import { NextResponse } from 'next/server';
import { normalizeDomain } from '@/lib/domain-normalization';
import { auditWebSecurity } from '@/lib/audit/web';
import { auditDnsSecurity } from '@/lib/audit/dns';
import { evaluateInternalPosture } from '@/lib/audit/internal-posture';
import { calculateRisk } from '@/lib/risk-engine';
import { calculateFinancialImpact } from '@/lib/financial-impact';
import { generateRemediationPlan } from '@/lib/remediation';
import { demoScenarios } from '@/data/demo-scenarios';

export const runtime = 'nodejs';

export async function POST(req) {
  try {
    const body = await req.json();

    if (body.demoMode && demoScenarios[body.demoMode]) {
      return NextResponse.json({ data: demoScenarios[body.demoMode] });
    }

    const { domain, employees, sector, dataType, digitalDependency, webProfile, answers } = body;
    
    if (!domain || domain.trim() === '') {
      return NextResponse.json({ error: 'Dominio requerido' }, { status: 400 });
    }

    const normalizedDomain = normalizeDomain(domain);
    if (!normalizedDomain) {
      return NextResponse.json({ error: 'Formato de dominio inválido' }, { status: 400 });
    }

    const [webResults, dnsResults] = await Promise.all([
      auditWebSecurity(normalizedDomain),
      auditDnsSecurity(normalizedDomain)
    ]);

    const postureResults = evaluateInternalPosture(answers || {});
    const pWebProfile = webProfile || 'informativa';

    // Calculate integrated risk applying Logic Caps and Form Context
    const riskData = calculateRisk(webResults, dnsResults, postureResults, pWebProfile);
    
    // Calculate business impacts based on complex Sector Data Matrices
    const impactData = calculateFinancialImpact(employees, riskData.score.total, sector, dataType, digitalDependency);
    
    // Generate actionable roadmap
    const remediationData = generateRemediationPlan(riskData.findings);

    // Partial state enforcement for network drops
    const isPartial = !webResults.reachable.value;

    const finalPayload = {
      profile: {
        domain: normalizedDomain,
        employees: parseInt(employees, 10) || 10,
        sector: sector || 'agencia',
        dataType: dataType || 'basicos',
        digitalDependency: digitalDependency || 'media',
        webProfile: pWebProfile
      },
      ...riskData,
      impact: impactData,
      remediation: remediationData,
      comparison: {
        currentRisk: riskData.score.severity,
        projectedRisk: riskData.score.total > 50 ? 'Bajo' : 'Medio',
        projectedScore: Math.min(100, riskData.score.total + 35)
      },
      metadata: {
        scannedAt: new Date().toISOString()
      }
    };

    return NextResponse.json({ data: finalPayload, partial: isPartial });

  } catch (error) {
    console.error('Audit API Error:', error);
    return NextResponse.json({ error: 'Error interno del servidor durante la evaluación.' }, { status: 500 });
  }
}
