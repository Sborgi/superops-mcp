
import { ToolDefinition } from "../types.js";
import { runGraphQL } from "../client.js";

const createClient: ToolDefinition = {
  name: "create_client",
  description: "Create a new Client organization.",
  inputSchema: {
    type: "object",
    properties: {
      name: { type: "string", description: "Company Name." },
      address: { type: "string" },
      city: { type: "string" },
      state: { type: "string" },
      zip: { type: "string" },
      timezone: { type: "string", description: "Timezone code (e.g., 'UTC', 'America/New_York'). Defaults to 'UTC'." },
    },
    required: ["name"],
  },
  handler: async (args) => {
    const { name: clientName, address, city, state, zip, timezone } = args as any;

    const input: any = {
      name: clientName,
      hqSite: {
         name: "HQ", // Default site name
         working24x7: true,
         timezoneCode: timezone || "UTC",
         line1: address,
         city: city,
         stateCode: state,
         postalCode: zip
      }
    };

    const query = `
      mutation CreateClient($input: CreateClientInputV2!) {
        createClientV2(input: $input) {
          accountId
          name
        }
      }
    `;

    const data = await runGraphQL(query, { input });
    return { content: [{ type: "text", text: JSON.stringify(data.createClientV2, null, 2) }] };
  }
};

const createRequester: ToolDefinition = {
  name: "create_requester",
  description: "Create a new Requester (Client User).",
  inputSchema: {
    type: "object",
    properties: {
      firstName: { type: "string" },
      lastName: { type: "string" },
      email: { type: "string" },
      clientId: { type: "string", description: "The Account ID of the client organization." },
      roleId: { type: "string", description: "Role ID. Defaults to '5' (Requester)." },
    },
    required: ["firstName", "email", "clientId"],
  },
  handler: async (args) => {
    const { firstName, lastName, email, clientId, roleId } = args as any;

    const input: any = {
      firstName,
      lastName,
      email,
      client: { accountId: clientId },
      role: { roleId: roleId || "5" } // Default to "Requester" (5)
    };

    const query = `
      mutation CreateRequester($input: CreateClientUserInput!) {
        createClientUser(input: $input) {
          userId
          firstName
          lastName
          email
        }
      }
    `;

    const data = await runGraphQL(query, { input });
    return { content: [{ type: "text", text: JSON.stringify(data.createClientUser, null, 2) }] };
  }
};

const listRoles: ToolDefinition = {
  name: "list_roles",
  description: "List available user roles.",
  inputSchema: {
    type: "object",
    properties: {},
  },
  handler: async () => {
    const query = `
      query {
        getRequesterRoleList {
          roleId
          name
        }
      }
    `;
    const data = await runGraphQL(query);
    return { content: [{ type: "text", text: JSON.stringify(data.getRequesterRoleList, null, 2) }] };
  }
};

export const clientTools = [
  createClient,
  createRequester,
  listRoles
];
