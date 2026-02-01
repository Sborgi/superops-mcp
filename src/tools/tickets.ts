
import { z } from "zod";
import { ToolDefinition } from "../types.js";
import { runGraphQL } from "../client.js";

const listTickets: ToolDefinition = {
  name: "list_tickets",
  description: "Fetch recent tickets with optional filtering.",
  inputSchema: {
    type: "object",
    properties: {
      limit: { type: "number", default: 5 },
      status: { type: "string", description: "Filter by status (e.g., 'Closed', 'Open')" },
    },
  },
  handler: async (args) => {
    const schema = z.object({
      limit: z.number().optional().default(5),
      status: z.string().optional()
    });
    
    const { limit, status } = schema.parse(args);
    
    const input: any = {
      pageSize: limit
    };

    if (status) {
      input.condition = {
        attribute: "status",
        operator: "includes",
        value: [status]
      };
    }

    const query = `
      query($input: ListInfoInput!) {
        getTicketList(input: $input) {
          tickets {
            ticketId
            displayId
            subject
            status
            priority
            client {
              name
            }
            requester {
              firstName
              lastName
            }
          }
        }
      }
    `;
    
    const data = await runGraphQL(query, { input });
    const tickets = data.getTicketList?.tickets || [];
    return { content: [{ type: "text", text: JSON.stringify(tickets, null, 2) }] };
  }
};

const getTicket: ToolDefinition = {
  name: "get_ticket",
  description: "Fetch details of a specific ticket by ID.",
  inputSchema: {
    type: "object",
    properties: {
      ticketId: { type: "string", description: "The ID of the ticket to fetch." },
    },
    required: ["ticketId"],
  },
  handler: async (args) => {
    const schema = z.object({
      ticketId: z.string()
    });
    const { ticketId } = schema.parse(args);

    const query = `
      query($id: ID!) {
        getTicket(input: { ticketId: $id }) {
           ticketId
           displayId
           subject
           description
           status
           priority
           client
           requester
           category
        }
      }
    `;
    const data = await runGraphQL(query, { id: ticketId });
    return { content: [{ type: "text", text: JSON.stringify(data.getTicket, null, 2) }] };
  }
};

const createTicket: ToolDefinition = {
  name: "create_ticket",
  description: "Create a new ticket.",
  inputSchema: {
    type: "object",
    properties: {
      subject: { type: "string", description: "The subject of the ticket." },
      description: { type: "string", description: "The description of the ticket issue." },
      clientId: { type: "string", description: "The Account ID of the client." },
      requesterId: { type: "string", description: "The User ID of the requester." },
      ticketType: { type: "string", description: "Type of ticket (e.g., 'incident'). Defaults to 'incident'." },
      priority: { type: "string", description: "Priority (e.g., 'Low', 'Medium', 'High')." },
      source: { type: "string", description: "Ticket source (e.g., 'AGENT', 'EMAIL', 'PORTAL'). Defaults to 'AGENT'." }
    },
    required: ["subject", "clientId", "requesterId"],
  },
  handler: async (args) => {
    const schema = z.object({
      subject: z.string(),
      description: z.string().optional(),
      clientId: z.string(),
      requesterId: z.string(),
      ticketType: z.string().optional().default("incident"),
      priority: z.string().optional(),
      source: z.string().optional().default("AGENT")
    });

    const { subject, description, clientId, requesterId, ticketType, priority, source } = schema.parse(args);
      
    const input: any = {
      subject,
      description,
      client: { accountId: clientId },
      requester: { userId: requesterId },
      ticketType,
      source
    };

    if (priority) input.priority = priority;

    const query = `
      mutation CreateTicket($input: CreateTicketInput!) {
        createTicket(input: $input) {
          ticketId
          displayId
          subject
          status
        }
      }
    `;
    
    const data = await runGraphQL(query, { input });
    return { content: [{ type: "text", text: JSON.stringify(data.createTicket, null, 2) }] };
  }
};

const updateTicket: ToolDefinition = {
  name: "update_ticket",
  description: "Update an existing ticket's properties.",
  inputSchema: {
    type: "object",
    properties: {
      ticketId: { type: "string", description: "The ID of the ticket to update." },
      status: { type: "string", description: "New status (e.g., 'Closed', 'Open')." },
      priority: { type: "string", description: "New priority." },
      subject: { type: "string", description: "New subject." },
    },
    required: ["ticketId"],
  },
  handler: async (args) => {
    const { ticketId, status, priority, subject } = args as any;
      
    const input: any = {
      ticketId,
    };

    if (status) input.status = status;
    if (priority) input.priority = priority;
    if (subject) input.subject = subject;

    const query = `
      mutation UpdateTicket($input: UpdateTicketInput!) {
        updateTicket(input: $input) {
          ticketId
          status
          priority
          subject
        }
      }
    `;
    
    const data = await runGraphQL(query, { input });
    return { content: [{ type: "text", text: JSON.stringify(data.updateTicket, null, 2) }] };
  }
};

const addTicketReply: ToolDefinition = {
  name: "add_ticket_reply",
  description: "Add a public reply (conversation) to a ticket.",
  inputSchema: {
    type: "object",
    properties: {
      ticketId: { type: "string", description: "The ID of the ticket." },
      content: { type: "string", description: "The content of the reply." },
      sendMail: { type: "boolean", description: "Whether to email the requester. Defaults to true." },
    },
    required: ["ticketId", "content"],
  },
  handler: async (args) => {
    const { ticketId, content, sendMail } = args as any;
      
    const input: any = {
      ticket: { ticketId },
      content,
      sendMail: sendMail ?? true,
    };

    const query = `
      mutation AddReply($input: CreateTicketConversationInput!) {
        createTicketConversation(input: $input) {
          conversationId
          content
          time
        }
      }
    `;
    
    const data = await runGraphQL(query, { input });
    return { content: [{ type: "text", text: JSON.stringify(data.createTicketConversation, null, 2) }] };
  }
};

const addTicketNote: ToolDefinition = {
  name: "add_ticket_note",
  description: "Add a private note to a ticket.",
  inputSchema: {
    type: "object",
    properties: {
      ticketId: { type: "string", description: "The ID of the ticket." },
      content: { type: "string", description: "The content of the note." },
    },
    required: ["ticketId", "content"],
  },
  handler: async (args) => {
    const { ticketId, content } = args as any;
      
    const input: any = {
      ticket: { ticketId },
      content,
      privacyType: "INTERNAL_NOTE" // Defaulting to internal note
    };

    const query = `
      mutation AddNote($input: CreateTicketNoteInput!) {
        createTicketNote(input: $input) {
          noteId
          content
        }
      }
    `;
    
    const data = await runGraphQL(query, { input });
    return { content: [{ type: "text", text: JSON.stringify(data.createTicketNote, null, 2) }] };
  }
};

export const ticketTools = [
  listTickets,
  getTicket,
  createTicket,
  updateTicket,
  addTicketReply,
  addTicketNote
];
