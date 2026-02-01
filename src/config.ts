
export const CONFIG = {
  API_KEY: process.env.SUPEROPS_API_KEY,
  SUBDOMAIN: process.env.SUPEROPS_SUBDOMAIN,
  API_URL: "https://api.superops.ai/msp"
};

export function validateConfig() {
  if (!CONFIG.API_KEY || !CONFIG.SUBDOMAIN) {
    console.error("Error: Missing SUPEROPS_API_KEY or SUPEROPS_SUBDOMAIN environment variables.");
    process.exit(1);
  }
}
