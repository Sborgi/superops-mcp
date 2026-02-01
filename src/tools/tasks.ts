
import { ToolDefinition } from "../types.js";
import { runGraphQL } from "../client.js";

const listTasks: ToolDefinition = {
  name: "list_tasks",
  description: "Fetch recent tasks.",
  inputSchema: {
    type: "object",
    properties: {
      limit: { type: "number", default: 5 },
      status: { type: "string", description: "Filter by status (e.g., 'Planned', 'In Progress', 'Completed')" },
    },
  },
  handler: async (args) => {
    const limit = args?.limit || 5;
    const status = args?.status as string | undefined;
    
    const input: any = {
      listInfo: {
        pageSize: limit
      }
    };

    if (status) {
      input.listInfo.condition = {
        attribute: "status",
        operator: "includes",
        value: [status]
      };
    }

    const query = `
      query($input: GetTaskListInput!) {
        getTaskList(input: $input) {
          tasks {
            taskId
            displayId
            title
            status
            priority
          }
        }
      }
    `;
    
    const data = await runGraphQL(query, { input });
    const tasks = data.getTaskList?.tasks || [];
    return { content: [{ type: "text", text: JSON.stringify(tasks, null, 2) }] };
  }
};

const createTicketTask: ToolDefinition = {
  name: "create_ticket_task",
  description: "Create a task linked to a ticket.",
  inputSchema: {
    type: "object",
    properties: {
      ticketId: { type: "string", description: "The ID of the ticket." },
      title: { type: "string", description: "Task title." },
      description: { type: "string" },
      status: { type: "string", description: "Task status. Defaults to 'Open'." },
    },
    required: ["ticketId", "title"],
  },
  handler: async (args) => {
    const { ticketId, title, description, status } = args as any;

    const input: any = {
      title,
      description,
      status: status || "Open",
      module: "TICKET",
      ticket: { ticketId }
    };

    const query = `
      mutation CreateTask($input: CreateTaskInput!) {
        createTask(input: $input) {
           task {
              taskId
              title
              status
           }
        }
      }
    `;

    const data = await runGraphQL(query, { input });
    return { content: [{ type: "text", text: JSON.stringify(data.createTask, null, 2) }] };
  }
};

export const taskTools = [
  listTasks,
  createTicketTask
];
