# SuperOps.ai MCP Server V2 🚀

> **The Official Unofficial Bridge between SuperOps.ai and your favorite AI.**

An open-source **Model Context Protocol (MCP)** server that empowers AI agents (like Claude, Gemini, ChatGPT) to interact directly with your **SuperOps.ai** MSP platform.

Now featuring **Full Write Capabilities**—turn conversation into action.

![License](https://img.shields.io/badge/License-MIT-blue.svg) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![Status](https://img.shields.io/badge/Status-Stable-green) ![Version](https://img.shields.io/badge/Version-2.0.0-blue)

---

## 🎯 Why This Matters

**The Problem:** Managing an MSP means context switching. You're constantly jumping between tickets, client documentation, and assets, manually correlating data.

**The Solution:** An **Autonomous Agent** that works alongside you.
- *Instead of clicking:* "Create a ticket for Acme."
- *Just say:* "Onboard Acme Corp and create a high-priority ticket for their printer issue."

**No clicking. No searching. Just action.**

---

## ✨ Key Features (V2)

### 🛠️ Core Capabilities
- **📝 Full Write Access:** Create and Update Tickets, Clients, Contacts, and Tasks.
- **⏱️ Smart Time Tracking:** Log worklogs directly from chat (`add_ticket_worklog`).
- **🏢 Instant Onboarding:** One-shot client creation (`create_client`) handling complex HQ site logic automatically.
- **🎫 Ticket Management:** Reply, Add Notes, and Update Status without leaving your AI interface.

### 🛡️ Enterprise Grade
- **🔒 Privacy-First:** Runs 100% locally—your API keys never leave your machine.
- **🧩 Extensible Architecture:** Modular design using Zod validation for robust type safety.
- **🔍 Self-Healing:** Dynamic schema introspection (`fetch_schema`) allows the AI to adapt to API changes.

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js v18+** installed.
- **Git** installed.
- An MCP-compatible client (e.g., Claude Desktop, Gemini CLI).

### 2. Installation

```bash
# Clone the repository
git clone https://github.com/Sborgi/superops-mcp.git
cd superops-mcp

# Install dependencies
npm install

# Build the server
npm run build
```

### 3. Configuration

Add the server to your MCP configuration file (e.g., `claude_desktop_config.json` or `gemini_config.json`).

**Windows Example:**
```json
{
  "mcpServers": {
    "superops": {
      "command": "node",
      "args": ["C:\\Users\\YOUR_USERNAME\\superops-mcp\\dist\\index.js"],
      "env": {
        "SUPEROPS_API_KEY": "YOUR_API_TOKEN",
        "SUPEROPS_SUBDOMAIN": "your-subdomain"
      }
    }
  }
}
```
> **Note:** Replace `C:\Users\YOUR_USERNAME` with your actual path. Use double backslashes `\\` on Windows.

---

## 💡 Usage Examples

### 🆕 Client Onboarding
> "Create a new client 'Stark Industries' located in New York, and add 'Tony Stark' as the primary contact."

### 🎫 Ticket Workflow
> "Summarize ticket #1024, then reply to the client saying we are investigating. Also, log 15 minutes of work for 'Initial Triage'."

### 🔍 Deep Dive Analysis
> "List all high-priority tickets created today and identify if any belong to VIP clients."

---

## 🐛 Troubleshooting

### Common Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| **401 Unauthorized** | Invalid API Key | Regenerate token in SuperOps Settings → API Token. |
| **404 Domain Not Found** | Wrong Subdomain | Use just `acme`, not `acme.superops.ai`. |
| **Field 'xyz' not found** | API Schema Change | Ask the AI to run `fetch_schema` to update its knowledge. |
| **Variable '$input' invalid** | Missing Fields | Check server logs. V2 now logs specific validation errors. |

### Verification Script
Want to test connectivity without the AI? Run the included integration test:

```bash
# Windows (PowerShell)
$env:SUPEROPS_API_KEY="your_key"
$env:SUPEROPS_SUBDOMAIN="your_subdomain"
npx tsx src/tests/integration.ts
```

---

## 📜 Changelog

### v2.0.0 (The "Action" Release)
- **New:** Full Write Capabilities (Tickets, Clients, Tasks, Worklogs).
- **New:** Zod Input Validation for robust error handling.
- **New:** Integration Test Suite.
- **Improved:** Error logs now sanitize sensitive data.
- **Changed:** Decoupled Pax8 integration (now a separate module).

### v1.0.0
- Initial release (Read-Only).

---

## 🤝 Contributing
Contributions are welcome! Please open an issue or submit a PR.
1. Fork repo.
2. Create branch (`git checkout -b feature/cool-thing`).
3. Commit & Push.
4. Open PR.

---

## 📄 License
MIT License - see [LICENSE](LICENSE) for details.

---

**Built with ❤️ by [Saber Borgi](https://github.com/Sborgi)**  
*Solution Engineer & AI Automation Enthusiast*

**⭐ Found this useful? Star the repo to help others discover it!**