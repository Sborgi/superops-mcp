#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { validateConfig } from "./config.js";
import { tools } from "./tools/index.js";

// --- CONFIGURATION ---
validateConfig();

// --- SERVER SETUP ---
const server = new Server(
  {
    name: "superops-mcp-server",
    version: "2.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// --- TOOL REGISTRATION ---

// 1. List Tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: tools.map(t => ({
      name: t.name,
      description: t.description,
      inputSchema: t.inputSchema,
    })),
  };
});

// 2. Call Tool
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const tool = tools.find(t => t.name === name);

  if (!tool) {
    return {
      content: [{ type: "text", text: `Error: Unknown tool '${name}'` }],
      isError: true,
    };
  }

  try {
    return await tool.handler(args);
  } catch (error: any) {
    return {
      content: [{ type: "text", text: `Error: ${error.message}` }],
      isError: true,
    };
  }
});

// --- START SERVER ---
const transport = new StdioServerTransport();
await server.connect(transport);
