export function normalizeDomain(input) {
  if (!input || typeof input !== 'string') return null;
  
  let domain = input.trim().toLowerCase();
  
  // Remove protocol
  domain = domain.replace(/^https?:\/\//, '');
  
  // Remove path and query strings
  domain = domain.split('/')[0];
  domain = domain.split('?')[0];
  
  // Remove trailing slashes and ports
  domain = domain.replace(/:\d+$/, '');
  
  // Remove 'www.'
  domain = domain.replace(/^www\./, '');
  
  if (!domain || !domain.includes('.')) return null;

  return domain;
}
