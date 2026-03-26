export async function checkWebSecurity(domain) {
  let url = domain;
  if (!domain.startsWith('http://') && !domain.startsWith('https://')) {
    url = `https://${domain}`;
  }

  const report = {
    https: { passed: false, message: 'Does not enforce HTTPS or failed to connect.' },
    hsts: { passed: false, message: 'HSTS header missing. Connection could be downgraded.' },
    csp: { passed: false, message: 'Content-Security-Policy missing. Vulnerable to XSS.' },
    xFrame: { passed: false, message: 'X-Frame-Options missing. Vulnerable to clickjacking.' },
    cookies: { passed: true, message: 'Cookies are secure or no cookies set.' },
    techStack: [],
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    
    // We do a GET request and only fetch headers or small amount of data
    const response = await fetch(url, { signal: controller.signal, redirect: 'follow' });
    clearTimeout(timeoutId);

    // HTTPS check
    if (response.url.startsWith('https://')) {
      report.https.passed = true;
      report.https.message = 'HTTPS is successfully enforced.';
      
      try {
        // Also check if http redirects to https
        const httpUrl = url.replace('https://', 'http://');
        const httpController = new AbortController();
        const httpTimeoutId = setTimeout(() => httpController.abort(), 3000);
        const httpResponse = await fetch(httpUrl, { signal: httpController.signal, redirect: 'manual' });
        clearTimeout(httpTimeoutId);
        if (httpResponse.status >= 300 && httpResponse.status < 400) {
          report.https.message = 'HTTPS is successfully enforced (Proper redirect in place).';
        }
      } catch (e) {
        // Ignore http fallback error
      }
    }

    const headers = response.headers;

    // HSTS
    if (headers.get('strict-transport-security')) {
      report.hsts.passed = true;
      report.hsts.message = 'HSTS is correctly enabled.';
    }

    // CSP
    if (headers.get('content-security-policy')) {
      report.csp.passed = true;
      report.csp.message = 'CSP is active, mitigating cross-site scripting (XSS).';
    }

    // X-Frame-Options
    if (headers.get('x-frame-options')) {
      report.xFrame.passed = true;
      report.xFrame.message = 'X-Frame-Options header present (prevents clickjacking).';
    }

    // Cookies
    const setCookie = headers.get('set-cookie');
    if (setCookie) {
      const isSecure = setCookie.toLowerCase().includes('secure');
      const isHttpOnly = setCookie.toLowerCase().includes('httponly');
      if (!isSecure || !isHttpOnly) {
        report.cookies.passed = false;
        report.cookies.message = 'Session cookies are missing Secure/HttpOnly flags.';
      }
    }

    // Tech Stack footprinting
    if (headers.get('server')) report.techStack.push(`Server: ${headers.get('server')}`);
    if (headers.get('x-powered-by')) report.techStack.push(`Powered By: ${headers.get('x-powered-by')}`);

  } catch (err) {
    if (err.name === 'AbortError') {
      report.https.message = 'Connection timed out while checking website.';
    } else {
      report.https.message = `Could not reach the web server: ${err.message}`;
    }
  }

  return report;
}
