# @tiag0ss/tsui-mcp

Local stdio MCP server for TSUI documentation. Install it from npm. It runs on the developer machine. There is no hosted endpoint.

## Setup

```json
{
  "mcpServers": {
    "tsui": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@tiag0ss/tsui-mcp"]
    }
  }
}
```

```bash
npx -y @tiag0ss/tsui-mcp
```

No API key is required.

## Tools

- `list_components` — list documentation pages, optionally by group
- `search_docs` — search by name, id, group, summary, or import
- `get_component_docs` — usage, props, notes, and import path
- `get_guidelines` — installation, theme, styles, labels, exports, Markdown, boards, MCP

## License

MIT
