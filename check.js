const { KuberhealthyClient } = require('@kuberhealthy/client');

const reportingURL = process.env.KH_REPORTING_URL;
const runUUID = process.env.KH_RUN_UUID;

if (!reportingURL || !runUUID) {
  console.error('KH_REPORTING_URL and KH_RUN_UUID must be set');
  process.exit(1);
}

const client = new KuberhealthyClient(reportingURL, runUUID);

async function main() {
  try {
    // Add your check logic here.
    await client.report(true, []);
    console.log('Reported success to Kuberhealthy');
  } catch (err) {
    console.error('Check logic failed:', err);
    try {
      await client.report(false, [err.message]);
    } catch (e) {
      console.error('Failed to report failure:', e);
    }
    process.exit(1);
  }
}

main();
