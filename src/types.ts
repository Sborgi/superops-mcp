
import { z } from "zod";

// Shared interface for a Tool Definition
// This ensures every tool we create has the same structure
export interface ToolDefinition {
  name: string;
  description: string;
  inputSchema: any; // We can use strict Zod schemas later, but for now we keep the JSON schema object
  handler: (args: any) => Promise<any>;
}
