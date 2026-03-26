import dns from 'dns/promises';

export async function checkEmailSecurity(domain) {
  // Strip protocol/paths if the user submits a URL instead of a domain
  let hostname = domain;
  try {
    const urlObj = new URL(domain.startsWith('http') ? domain : `https://${domain}`);
    hostname = urlObj.hostname;
  } catch(e) {}

  // Strip 'www.' if present for email checks
  hostname = hostname.replace(/^www\./, '');

  const report = {
    spf: { passed: false, message: 'Your email system is vulnerable to spoofing attacks (No SPF record).' },
    dmarc: { passed: false, message: 'No DMARC record found. High risk of email impersonation.' }
  };

  try {
    // Check SPF
    const txtRecords = await dns.resolveTxt(hostname).catch(() => []);
    const flatTxt = txtRecords.map(r => r.join(''));
    
    const spfRecord = flatTxt.find(r => r.toLowerCase().startsWith('v=spf1'));
    if (spfRecord) {
      report.spf.passed = true;
      if (spfRecord.includes('~all')) {
        report.spf.message = 'SPF record is present (Soft Fail configured). Valid but could be stricter.';
      } else if (spfRecord.includes('-all')) {
        report.spf.message = 'SPF record is perfectly configured with a strict Hard Fail policy.';
      } else {
        report.spf.message = 'SPF record is present but might be overly permissive.';
      }
    }

    // Check DMARC
    const dmarcRecords = await dns.resolveTxt(`_dmarc.${hostname}`).catch(() => []);
    const flatDmarc = dmarcRecords.map(r => r.join(''));
    const dmarcRecord = flatDmarc.find(r => r.toLowerCase().startsWith('v=dmarc1'));
    
    if (dmarcRecord) {
      report.dmarc.passed = true;
      if (dmarcRecord.includes('p=reject')) {
        report.dmarc.message = 'DMARC policy set to Reject. Excellent protection against impersonation.';
      } else if (dmarcRecord.includes('p=quarantine')) {
        report.dmarc.message = 'DMARC policy set to Quarantine. Good protection.';
      } else if (dmarcRecord.includes('p=none')) {
        report.dmarc.message = 'DMARC is present but policy is None (Monitoring only). Action required to be fully secure.';
      } else {
        report.dmarc.message = 'DMARC record is correctly set.';
      }
    }
  } catch (error) {
    console.error('DNS Lookup Error:', error.message);
  }

  return report;
}
