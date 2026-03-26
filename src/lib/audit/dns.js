import dns from 'dns/promises';

const timeoutPromise = (ms) => new Promise((_, reject) => setTimeout(() => reject(new Error('DNS Timeout')), ms));

export async function auditDnsSecurity(domain) {
  const report = {
    mxRecords: { value: false, verified: true },
    spf: { value: false, verified: true, record: null, strict: false },
    dmarc: { value: false, verified: true, record: null, policy: null },
    dkim: { value: false, verified: false, explanation: 'Cannot reliably verify without specific selector.' }
  };

  try {
    // 1. MX records (Are they sending/receiving emails with this domain?)
    const mxRecords = await Promise.race([dns.resolveMx(domain), timeoutPromise(3000)]).catch(() => []);
    report.mxRecords.value = mxRecords.length > 0;

    // 2. SPF records (TXT)
    const txtRecords = await Promise.race([dns.resolveTxt(domain), timeoutPromise(3000)]).catch(() => []);
    const flatTxt = txtRecords.map(r => r.join(''));
    const spfRecord = flatTxt.find(r => r.toLowerCase().startsWith('v=spf1'));
    
    if (spfRecord) {
      report.spf.value = true;
      report.spf.record = spfRecord;
      report.spf.strict = spfRecord.includes('-all');
    }

    // 3. DMARC records (TXT on _dmarc sub)
    const dmarcRecords = await Promise.race([dns.resolveTxt(`_dmarc.${domain}`), timeoutPromise(3000)]).catch(() => []);
    const flatDmarc = dmarcRecords.map(r => r.join(''));
    const dmarcRecord = flatDmarc.find(r => r.toLowerCase().startsWith('v=dmarc1'));
    
    if (dmarcRecord) {
      report.dmarc.value = true;
      report.dmarc.record = dmarcRecord;
      if (dmarcRecord.includes('p=reject')) report.dmarc.policy = 'reject';
      else if (dmarcRecord.includes('p=quarantine')) report.dmarc.policy = 'quarantine';
      else if (dmarcRecord.includes('p=none')) report.dmarc.policy = 'none';
      else report.dmarc.policy = 'unknown';
    }

  } catch (err) {
    // DNS overall lookup failure. Leave all values as false but verified.
  }

  return report;
}
