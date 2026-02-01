
import { CONFIG } from "./config.js";

export async function runGraphQL(query: string, variables: any = {}) {
  const response = await fetch(CONFIG.API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${CONFIG.API_KEY}`,
      "CustomerSubDomain": CONFIG.SUBDOMAIN!,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`HTTP Error ${response.status}: ${text}`);
  }

  const result = await response.json() as any;

  if (result.errors && result.errors.length > 0) {
    const errorMessages = result.errors.map((e: any) => e.message).join(", ");
    
    // Simple sanitizer to avoid logging massive objects or secrets
    const sanitize = (obj: any) => {
      if (!obj) return obj;
      const copy = { ...obj };
      const sensitiveKeys = ["password", "token", "secret", "auth"];
      for (const key of Object.keys(copy)) {
        if (sensitiveKeys.some(k => key.toLowerCase().includes(k))) {
          copy[key] = "***REDACTED***";
        }
      }
      return copy;
    };

    console.error("GraphQL Error Details:", {
      errors: result.errors,
      variables: sanitize(variables)
    });
    throw new Error(`GraphQL Error: ${errorMessages}`);
  }

  return result.data;
}
