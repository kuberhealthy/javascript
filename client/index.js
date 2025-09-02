class KuberhealthyClient {
  constructor(reportingURL, runUUID) {
    if (!reportingURL || !runUUID) {
      throw new Error('reportingURL and runUUID are required');
    }
    this.reportingURL = reportingURL;
    this.runUUID = runUUID;
  }

  async report(ok, errors) {
    const res = await fetch(this.reportingURL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'kh-run-uuid': this.runUUID,
      },
      body: JSON.stringify({ ok, errors }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Kuberhealthy responded with ${res.status}: ${text}`);
    }
  }
}

module.exports = { KuberhealthyClient };
