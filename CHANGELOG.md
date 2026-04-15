# Changelog

All notable changes to the Cursor MCP Server project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-04-15

### Added
- Initial release of Cursor MCP Server
- 8 core tools:
  - cursor_chat - Open Cursor AI chat window
  - cursor_open_file - Open file in Cursor editor
  - cursor_goto - Jump to file:line
  - cursor_diff - Compare two files
  - cursor_add_folder - Add folder to Cursor workspace
  - cursor_search_files - Search files using ripgrep
  - cursor_read_file - Read file content
  - cursor_write_file - Write file content
- Complete MCP JSON-RPC protocol support
- Hermes Agent integration
- Bilingual documentation (English/Chinese)
- Comprehensive test suite
- MIT License

### Documentation
- Full README with API reference
- Quick start guide
- 5 workflow examples
- FAQ section
- Troubleshooting guide

### Performance
- Startup time: <100ms
- Tool response: <1s (most operations)
- Memory usage: ~20MB idle
- Zero external dependencies

### Security
- Input validation for all tools
- Path traversal protection
- No external dependencies
- No sensitive information in code

---

## [Unreleased]

### Planned
- Cursor AI direct integration (via API)
- Workspace management tools
- Extension control (enable/disable Cursor extensions)
- Code execution (run code in Cursor's terminal)
- Git integration (commit/push/pull via Cursor)
- Web UI for tool management
- Performance optimizations (caching, concurrent processing)

---

## Version History Summary

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-04-15 | Initial release with 8 tools and bilingual documentation |

---

## Contributing

See [README.md](README.md) for contribution guidelines.

## Links

- [GitHub Repository](https://github.com/YOUR_USERNAME/cursor-mcp-server)
- [Documentation](README.md)
- [Quick Start Guide](QUICKSTART.md)
- [Issues](https://github.com/YOUR_USERNAME/cursor-mcp-server/issues)
