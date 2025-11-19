# SuperOps MCP Server 🚀

A Model Context Protocol (MCP) server that connects AI assistants like Claude to **SuperOps.ai**. 

Built with TypeScript, this server acts as a bridge to your MSP data, allowing you to query Tickets, Assets, Clients, and Policies using natural language.

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![MCP](https://img.shields.io/badge/MCP-Compatible-green)

## 🎯 Features

* **🎫 Instant Ticket Access:** specialized tool to quickly fetch and summarize recent tickets.
* **🔍 Universal Schema Inspection:** The unique `inspect_schema` tool allows Claude to "read" your SuperOps database structure dynamically. This means you can query **Assets, Requesters, Clients, or Policies** without needing custom code for every field.
* **📊 Raw GraphQL Power:** Execute complex, custom GraphQL queries directly from the chat interface.
* **🔒 Secure & Local:** Runs entirely on your local machine. Your API keys never leave your network.

## 📋 Prerequisites

* **Node.js:** v18 or higher
* **SuperOps.ai Account:** You need an API Token and your Subdomain.
* **Claude Desktop:** (Or any other MCP-compatible client).

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone [https://github.com/YOUR_GITHUB_USERNAME/superops-mcp.git](https://github.com/YOUR_GITHUB_USERNAME/superops-mcp.git)
cd superops-mcp