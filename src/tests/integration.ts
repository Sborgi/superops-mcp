
import { CONFIG } from "../config.js";
import { runGraphQL } from "../client.js";

async function runIntegrationTest() {
  console.log("🔍 Starting SuperOps Integration Test...");

  // 1. Verify Config
  if (!CONFIG.API_KEY || !CONFIG.SUBDOMAIN) {
    console.error("❌ Skipped: Missing API_KEY or SUBDOMAIN env vars.");
    console.log("   (Run this test with 'SUPEROPS_API_KEY=... SUPEROPS_SUBDOMAIN=... node ...')");
    process.exit(0); // Exit cleanly if just skipping
  }
  console.log("✅ Configuration loaded.");

  // 2. Test List Tickets (Read)
  try {
    console.log("📡 Testing: List Tickets (Read Operation)...");
    const query = `
      query {
        getTicketList(input: { pageSize: 1 }) {
          tickets {
             ticketId
             subject
          }
        }
      }
    `;
    const data = await runGraphQL(query);
    const count = data.getTicketList?.tickets?.length || 0;
    console.log(`✅ Success: Fetched ${count} tickets.`);
    if (count > 0) {
      console.log(`   Sample: [${data.getTicketList.tickets[0].ticketId}] ${data.getTicketList.tickets[0].subject}`);
    }
  } catch (error: any) {
    console.error("❌ Failed: List Tickets", error.message);
    process.exit(1);
  }

  console.log("🎉 Integration Test Passed!");
}

runIntegrationTest();
