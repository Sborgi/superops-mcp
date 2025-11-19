#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// --- CONFIGURATION ---
const API_KEY = process.env.SUPEROPS_API_KEY;
const SUBDOMAIN = process.env.SUPEROPS_SUBDOMAIN;
const API_URL = "https://api.superops.ai/msp"; // Fixed URL

if (!API_KEY || !SUBDOMAIN) {
  console.error("Error: Missing API_KEY or SUBDOMAIN.");
  process.exit(1);
}

// --- SERVER SETUP ---
const server = new Server(
  {
    name: "superops-mcp-server",
    version: "1.0.4",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// --- API HELPER ---
async function runGraphQL(query: string, variables: any = {}) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`,
      "CustomerSubDomain": SUBDOMAIN!,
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
    throw new Error(`GraphQL Error: ${errorMessages}`);
  }

  return result.data;
}

// --- TOOL DEFINITIONS ---
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "list_tickets",
        description: "Fetch recent tickets.",
        inputSchema: {
          type: "object",
          properties: {
            limit: { type: "number", default: 5 },
          },
        },
      },
      {
        name: "run_graphql",
        description: "Run a raw GraphQL query.",
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string" },
          },
          required: ["query"],
        },
      },
    ],
  };
});

// --- TOOL LOGIC ---
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "list_tickets") {
      const limit = args?.limit || 5;
      
      // FIXED QUERY:
      // 1. Changed 'id' to 'ticketNumber'
      // 2. Changed 'client { name }' to just 'client' (it returns JSON)
      const query = `
        query {
          getTicketList(input: { }) {
            tickets {
              ticketNumber
              subject
              status
              priority
              client 
            }
          }
        }
      `;
      
      const data = await runGraphQL(query);
      const tickets = data.getTicketList?.tickets?.slice(0, limit) || [];
      return { content: [{ type: "text", text: JSON.stringify(tickets, null, 2) }] };
    }

    if (name === "run_graphql") {
      const query = args?.query as string;
      const data = await runGraphQL(query);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
    
    throw new Error(`Unknown tool: ${name}`);
  } catch (error: any) {
    return {
      content: [{ type: "text", text: `Error: ${error.message}` }],
      isError: true,
    };
  }
});

const transport = new StdioServerTransport();
await server.connect(transport);