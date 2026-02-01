
import { ToolDefinition } from "../types.js";
import { runGraphQL } from "../client.js";

const addTicketWorklog: ToolDefinition = {
  name: "add_ticket_worklog",
  description: "Add a worklog entry (time tracking) to a ticket.",
  inputSchema: {
    type: "object",
    properties: {
      ticketId: { type: "string", description: "The ID of the ticket." },
      startTime: { type: "string", description: "Start time in ISO format (e.g., 2023-10-27T10:00:00Z)." },
      duration: { type: "string", description: "Duration in HH:MM format (e.g., '00:30' for 30 mins)." },
      description: { type: "string", description: "Notes for the worklog." },
    },
    required: ["ticketId", "startTime", "duration"],
  },
  handler: async (args) => {
    const { ticketId, startTime, duration, description } = args as any;

    const entryInput: any = {
      billDateTime: startTime,
      qty: duration,
      notes: description,
      workItem: {
        workId: ticketId,
        module: "TICKET"
      }
    };

    const query = `
      mutation CreateWorklog($input: [CreateWorklogEntryInput!]!) {
        createWorklogEntries(input: $input) {
           worklogIds
        }
      }
    `;

    // Mutation expects a List of inputs
    const data = await runGraphQL(query, { input: [entryInput] });
    return { content: [{ type: "text", text: JSON.stringify(data.createWorklogEntries, null, 2) }] };
  }
};

export const worklogTools = [
  addTicketWorklog
];
