const testCases = [
  "google.com",
  "stripe.com",
  "github.com",
  "vercel.com",
  "news.ycombinator.com",
  "bbc.com",
  "reddit.com",
  "neverssl.com",
  "example.com",
  "craigslist.org",
  "expired.badssl.com", 
  "definitely-invalid-domain-999.xyz", 
  "10.255.255.1", 
  "http:////invalid!!!", 
  "" 
];

async function runTest(domain) {
  try {
    const res = await fetch('http://127.0.0.1:3000/api/audit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ domain, employees: "25", answers: {} })
    });
    const data = await res.json();
    return { domain, status: res.status, data };
  } catch (e) {
    return { domain, error: e.message };
  }
}

async function runAll() {
  console.log("Starting QA Pass...\n");
  for (const domain of testCases) {
    const result = await runTest(domain);
    if (result.status === 200 && result.data && result.data.data) {
      const score = result.data.data.score;
      console.log(`[OK] ${domain} -> Score: ${score?.total} (${score?.severity}) | Findings: ${result.data.data.findings?.length} | Partial: ${result.data.partial}`);
    } else {
      console.log(`[FAILED] ${domain} -> Status: ${result.status} | Err: ${result.error || result.data?.error}`);
    }
  }
}

runAll();
