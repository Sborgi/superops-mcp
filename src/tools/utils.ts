
import { getIntrospectionQuery } from "graphql";
import { writeFile } from "fs/promises";
import { ToolDefinition } from "../types.js";
import { runGraphQL } from "../client.js";

const runRawGraphQL: ToolDefinition = {
  name: "run_graphql",
  description: "Run a raw GraphQL query.",
  inputSchema: {
    type: "object",
    properties: {
      query: { type: "string" },
    },
    required: ["query"],
  },
  handler: async (args) => {
    const query = args?.query as string;
    const data = await runGraphQL(query);
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
};

const fetchSchema: ToolDefinition = {
  name: "fetch_schema",
  description: "Fetch the GraphQL schema and cache it.",
  inputSchema: {
    type: "object",
    properties: {},
  },
  handler: async () => {
    try {
      console.log("Fetching GraphQL schema...");
      const introspectionQuery = getIntrospectionQuery();
      const schemaData = await runGraphQL(introspectionQuery);
      await writeFile("schema.json", JSON.stringify(schemaData, null, 2));
      console.log("Schema cached successfully to schema.json");
      return { content: [{ type: "text", text: "Schema fetched and cached successfully." }] };
    } catch (error: any) {
      console.error("Error fetching or caching schema:", error);
      throw new Error(`Error fetching schema: ${error.message}`);
    }
  }
};

export const utilTools = [
  runRawGraphQL,
  fetchSchema
];
