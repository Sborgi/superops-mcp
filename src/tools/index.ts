
import { ticketTools } from "./tickets.js";
import { clientTools } from "./clients.js";
import { taskTools } from "./tasks.js";
import { worklogTools } from "./worklogs.js";
import { utilTools } from "./utils.js";
import { ToolDefinition } from "../types.js";

export const tools: ToolDefinition[] = [
  ...ticketTools,
  ...clientTools,
  ...taskTools,
  ...worklogTools,
  ...utilTools
];
