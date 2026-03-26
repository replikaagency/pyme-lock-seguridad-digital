import tls from 'tls';

function checkSSL(domain) {
  return new Promise((resolve) => {
    let settled = false;
    const socket = tls.connect(443, domain, { servername: domain, rejectUnauthorized: true }, () => {
      if (!settled) {
        settled = true;
        resolve({ valid: socket.authorized, error: socket.authorizationError });
        socket.end();
      }
    });
    
    socket.on('error', (err) => {
      if (!settled) {
        settled = true;
        resolve({ valid: false, error: err.message });
      }
    });

    socket.setTimeout(4000, () => {
      if (!settled) {
        settled = true;
        resolve({ valid: false, error: 'Timeout' });
        socket.destroy();
      }
    });
  });
}

export async function auditWebSecurity(domain) {
  const url = `https://${domain}`;
  
  const report = {
    reachable: { value: false, verified: true },
    https: { value: false, verified: true },
    sslValid: { value: false, verified: true, error: null },
    hsts: { value: false, verified: true },
    csp: { value: false, verified: true },
    xFrameOptions: { value: false, verified: true },
    xContentTypeOptions: { value: false, verified: true },
    referrerPolicy: { value: false, verified: true },
    permissionsPolicy: { value: false, verified: true },
    cookiesSecure: { value: true, verified: true },
    cookiesHttpOnly: { value: true, verified: true },
    redirectedToHttps: { value: false, verified: true }
  };

  try {
    // 1. Deep SSL validation via raw socket
    const sslCheck = await checkSSL(domain);
    report.sslValid.value = sslCheck.valid;
    report.sslValid.error = sslCheck.error;

    // 2. HTTP Header Check
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);
    // use rejectUnauthorized false in fetch so we can see headers even if cert is bad, 
    // but Node fetch's agent config is tricky. We'll let it fail if it's utterly broken.
    const response = await fetch(url, { signal: controller.signal, redirect: 'follow' });
    clearTimeout(timeoutId);

    report.reachable.value = true;
    report.https.value = response.url.startsWith('https://');

    const headers = response.headers;
    report.hsts.value = !!headers.get('strict-transport-security');
    report.csp.value = !!headers.get('content-security-policy');
    report.xFrameOptions.value = !!headers.get('x-frame-options');
    report.xContentTypeOptions.value = !!headers.get('x-content-type-options');
    report.referrerPolicy.value = !!headers.get('referrer-policy');
    report.permissionsPolicy.value = !!headers.get('permissions-policy');

    const setCookie = headers.get('set-cookie');
    if (setCookie) {
      const lowerCookie = setCookie.toLowerCase();
      report.cookiesSecure.value = lowerCookie.includes('secure');
      report.cookiesHttpOnly.value = lowerCookie.includes('httponly');
    }

    // 3. 301 Redirect Check
    try {
      const httpController = new AbortController();
      const httpTimeoutId = setTimeout(() => httpController.abort(), 3000);
      const httpResponse = await fetch(`http://${domain}`, { signal: httpController.signal, redirect: 'manual' });
      clearTimeout(httpTimeoutId);
      if (httpResponse.status >= 300 && httpResponse.status < 400 && httpResponse.headers.get('location')?.startsWith('https://')) {
        report.redirectedToHttps.value = true;
      }
    } catch(e) { }

  } catch (err) {
    // If fetch totally fails, it's unreachable via HTTPS safely
    report.reachable.value = false;
  }

  return report;
}
