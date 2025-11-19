# SuperOps MCP Server 🚀

An open-source **Model Context Protocol (MCP)** server that bridges AI assistants like **Claude Desktop** with your **SuperOps.ai** MSP platform—enabling natural language queries for tickets, assets, clients, and more.

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Status](https://img.shields.io/badge/Status-Stable-green)

## 🎯 Why This Exists

**The Problem:** Managing an MSP means juggling multiple tabs, drilling through UI layers, and manually correlating data across tickets, assets, and clients.

**The Solution:** Ask Claude in plain English:
- *"What's the status of the printer ticket?"*
- *"List all Dell laptops for Acme Corp"*
- *"Show me open tickets from today"*

No clicking. No searching. Just answers.

---

## ✨ Key Features

- **🎫 Smart Ticket Management** - Instant ticket lookups with intelligent summarization
- **🔍 Dynamic Schema Discovery** - Claude learns your SuperOps data structure on-the-fly via `inspect_schema`
- **📊 Raw GraphQL Access** - Execute complex custom queries for advanced workflows
- **🔒 Privacy-First** - Runs 100% locally—your API keys never leave your machine
- **🧩 Extensible** - Query Assets, Requesters, Clients, Policies, and custom entities without code changes

---

## 📋 Prerequisites

| Requirement | Version | Download |
|------------|---------|----------|
| Node.js | v18+ | [nodejs.org](https://nodejs.org/) |
| Git | Latest | [git-scm.com](https://git-scm.com/) |
| Claude Desktop | Latest | [claude.ai/download](https://claude.ai/download) |

---

## ⚙️ Installation

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/superops-mcp.git
cd superops-mcp
npm install
```

### 2. Build the Server

```bash
npm run build
```

> **Note:** Re-run this after any code modifications.

### 3. Gather Credentials

You'll need two values from your SuperOps account:

**API Token:**
1. Navigate to **Settings → API Token** (or click **Profile Icon → My Profile**)
2. Click **Generate** and copy the token

**Subdomain:**
- Extract from your URL: `https://acme-msp.superops.ai/` → `acme-msp`
- ⚠️ **Do not** include `.superops.ai`

---

## 🔌 Claude Desktop Configuration

### Locate Your Config File

**Windows:**
```
%APPDATA%\Claude\claude_desktop_config.json
```
Press `Win+R`, paste path, hit Enter.

**macOS:**
```
~/Library/Application Support/Claude/claude_desktop_config.json
```
Open via Finder or: `open ~/Library/Application\ Support/Claude/`

**Linux:**
```
~/.config/Claude/claude_desktop_config.json
```

### Add Server Configuration

Replace `YOUR_USERNAME`, `paste_your_token_here`, and `paste_your_subdomain_here` with your actual values:

**Windows:**
```json
{
  "mcpServers": {
    "superops": {
      "command": "node",
      "args": ["C:\\Users\\YOUR_USERNAME\\superops-mcp\\dist\\index.js"],
      "env": {
        "SUPEROPS_API_KEY": "paste_your_token_here",
        "SUPEROPS_SUBDOMAIN": "paste_your_subdomain_here"
      }
    }
  }
}
```

**macOS/Linux:**
```json
{
  "mcpServers": {
    "superops": {
      "command": "node",
      "args": ["/Users/YOUR_USERNAME/superops-mcp/dist/index.js"],
      "env": {
        "SUPEROPS_API_KEY": "paste_your_token_here",
        "SUPEROPS_SUBDOMAIN": "paste_your_subdomain_here"
      }
    }
  }
}
```

> ⚠️ **Windows Users:** Use double backslashes (`\\`) in paths  
> ⚠️ **Mac/Linux Users:** Use forward slashes (`/`)

### Restart Claude

1. Fully quit Claude (Right-click tray icon → Quit)
2. Reopen the app
3. Look for the **🔌 plug icon** to confirm connection

---

## 💡 Usage Examples

### Basic Ticket Queries
```
"List the last 5 tickets"
"Who is the contact for the most recent ticket?"
"Show me all open tickets from today"
```

### Dynamic Schema Discovery (The Secret Sauce ✨)
Before querying a new entity type, have Claude inspect its structure:

```
"Inspect the schema for 'Asset' and show available fields"
"Now list all Assets where manufacturer is 'Dell'"
```

This teaches Claude your SuperOps data model in real-time.

### Advanced Operations
```
"Find tickets created today in 'Open' status"
"List all clients with active contracts"
"Show assets assigned to ticket #12345"
```

### Raw GraphQL (For Power Users)
```
"Execute a GraphQL query to get tickets with priority 'High'"
```

---

## 🐛 Troubleshooting

### Connection Issues (Red 🔌 Icon)

**Problem:** Claude can't reach the server

**Solutions:**
- Verify `npm run build` completed successfully
- Check `dist/index.js` exists
- Confirm config path points to `dist/index.js`
- Windows: Verify double backslashes (`\\`)
- Restart Claude completely (not just refresh)

### Authentication Errors

**`401 Unauthorized`**
- API Key is incorrect in `claude_desktop_config.json`
- Token may have expired—regenerate in SuperOps

**`404 Domain Not Found`**
- Subdomain format is wrong
- Should be `acme-msp`, NOT `https://acme-msp.superops.ai`

### Schema/Field Errors

**`Field 'xyz' not found`**

SuperOps field names can be tricky. Use dynamic inspection:
```
"Inspect the schema for 'Ticket' to see correct field names"
```

Then query using the exact names revealed.

---

## 🏗️ Architecture

```
Claude Desktop
    ↓ (MCP Protocol)
SuperOps MCP Server (Node.js)
    ↓ (GraphQL)
SuperOps.ai API
```

**Key Components:**
- **Schema Inspector** - Introspects SuperOps GraphQL schema on-demand
- **Query Builder** - Translates natural language into GraphQL
- **Response Formatter** - Structures API responses for Claude

---

## 🤝 Contributing

Contributions welcome! Here's how:

1. **Fork** this repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a **Pull Request**

### Development Setup

```bash
npm install
npm run build  # Compile TypeScript
npm run watch  # Auto-rebuild on changes
```

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details

---

## 🙏 Credits

**Built by [Saber Borgi](https://github.com/YOUR_GITHUB_USERNAME)**  
*Solution Engineer passionate about automation and AI integration*

---

## 🔗 Resources

- [SuperOps.ai Documentation](https://docs.superops.ai/)
- [Model Context Protocol Spec](https://modelcontextprotocol.io/)
- [Claude Desktop](https://claude.ai/download)

---

**⭐ Found this useful? Star the repo to help others discover it!**
