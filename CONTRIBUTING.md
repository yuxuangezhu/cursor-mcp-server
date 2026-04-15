# Contributing to Cursor MCP Server

Thank you for your interest in contributing to Cursor MCP Server! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)
- [Submitting Changes](#submitting-changes)

---

## 🤝 Code of Conduct

This project adheres to a code of conduct. By participating, you are expected to uphold this code.

**Our Pledge:**
- Be respectful and inclusive
- Welcome diverse perspectives
- Focus on constructive collaboration
- Be open to feedback

**Our Standards:**
- Use welcoming and inclusive language
- Be respectful of differing viewpoints
- Gracefully accept constructive criticism
- Focus on what is best for the community

---

## 🚀 How to Contribute

### Reporting Bugs

1. Check existing issues first
2. Create a new issue with:
   - Clear title
   - Detailed description
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (OS, Node.js version)
   - Screenshots if applicable

### Suggesting Enhancements

1. Check if already requested
2. Create an issue with:
   - Clear title
   - Detailed explanation
   - Use cases
   - Potential implementation approach

### Submitting Code

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Update documentation
6. Submit a pull request

---

## 💻 Development Setup

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- Cursor IDE (for testing)

### Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/cursor-mcp-server.git
cd cursor-mcp-server

# Install dependencies
npm install

# Run tests
npm test
```

### Development Workflow

```bash
# Watch mode (auto-reload)
npm run dev

# Run tests
node test-server.js

# Run with Hermes Agent
hermes mcp test cursor
```

---

## 📐 Coding Standards

### JavaScript/Node.js

- Use ES6+ features
- Follow the existing code style
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Example

```javascript
// ✅ Good
async function handleCursorOpenFile(args) {
  const { path, line } = args;
  try {
    const { stdout, stderr } = await execAsync(`cursor "${path}"`);
    return `File opened: ${path}`;
  } catch (error) {
    throw new Error(`Failed to open file: ${error.message}`);
  }
}

// ❌ Bad
async function f(x) {
  const t = execAsync(x);
  return t;
}
```

### Tool Implementation Guidelines

When adding a new tool:

1. Add tool definition to `TOOLS` array
2. Implement handler function
3. Add case to `handleToolCall()`
4. Write tests
5. Update documentation (README.md)
6. Add example usage

```javascript
// 1. Add to TOOLS array
{
  name: 'my_tool',
  description: 'My tool description',
  inputSchema: {
    type: 'object',
    properties: {
      param1: {
        type: 'string',
        description: 'Parameter description',
      },
    },
    required: ['param1'],
  },
}

// 2. Implement handler
async function handleMyTool(args) {
  const { param1 } = args;
  // Implementation
  return result;
}

// 3. Add to handleToolCall
case 'my_tool':
  result = await handleMyTool(args);
  break;
```

---

## 🧪 Testing

### Test Requirements

- All new features must have tests
- Maintain test coverage above 80%
- Tests should be fast and reliable

### Running Tests

```bash
# Run all tests
node test-server.js

# Run specific test
# (edit test-server.js to run specific tests)
```

### Test Structure

```javascript
// Example test structure
console.log('🧪 Testing my_tool...');
try {
  const result = await client.callTool({
    name: 'my_tool',
    arguments: {
      param1: 'test value',
    },
  });
  console.log('✅ my_tool works!');
  console.log(`Result: ${result.content[0].text}`);
} catch (error) {
  console.error('❌ my_tool failed:', error.message);
}
```

---

## 📚 Documentation

### Documentation Requirements

- Update README.md for new features
- Add API documentation
- Include usage examples
- Keep bilingual documentation in sync
- Update CHANGELOG.md

### Documentation Style

- Use clear, concise language
- Provide examples for all features
- Include both English and Chinese
- Use consistent formatting
- Update diagrams if needed

---

## 📤 Submitting Changes

### Pull Request Process

1. **Before submitting:**
   - Run tests: `node test-server.js`
   - Update documentation
   - Ensure code follows standards
   - Update CHANGELOG.md

2. **PR Title:**
   - Use clear, descriptive titles
   - Include issue number if applicable
   - Example: "Add new tool: cursor_search_in_files (#42)"

3. **PR Description:**
   - Summary of changes
   - Related issue(s)
   - Screenshots if applicable
   - Testing performed
   - Breaking changes (if any)

4. **PR Checklist:**
   - [ ] Tests pass
   - [ ] Documentation updated
   - [ ] Code follows standards
   - [ ] CHANGELOG.md updated
   - [ ] No sensitive information

### Code Review Process

1. Automated checks run
2. Reviewer(s) review the PR
3. Address feedback
4. Approval and merge

---

## 🏗️ Project Structure

```
cursor-mcp-server/
├── index.js              # Main MCP server
├── test-server.js       # Test suite
├── package.json         # Project configuration
├── README.md           # Full documentation (bilingual)
├── QUICKSTART.md       # Quick start guide (bilingual)
├── CHANGELOG.md        # Version history
├── CONTRIBUTING.md     # This file
├── LICENSE            # MIT License
└── .gitignore        # Git ignore rules
```

---

## 🔧 Common Tasks

### Adding a New Tool

1. Add tool definition to `TOOLS` array
2. Implement handler function
3. Add case in `handleToolCall()`
4. Write tests in `test-server.js`
5. Update README.md (API reference)
6. Update QUICKSTART.md (examples)

### Fixing a Bug

1. Create issue with bug report
2. Create branch: `git checkout -b fix/bug-name`
3. Write failing test
4. Fix bug
5. Ensure tests pass
6. Update documentation
7. Submit PR

### Adding Documentation

1. Follow existing style
2. Keep English and Chinese in sync
3. Include examples
4. Update table of contents
5. Test examples work

---

## 📞 Getting Help

- 📖 [Documentation](README.md)
- 🐛 [Issues](https://github.com/YOUR_USERNAME/cursor-mcp-server/issues)
- 💬 [Discussions](https://github.com/YOUR_USERNAME/cursor-mcp-server/discussions)

---

## 🎯 Contribution Ideas

Looking for something to contribute? Here are some ideas:

- Add new tools (see ROADMAP in README)
- Improve test coverage
- Enhance documentation
- Add more examples
- Performance optimizations
- Bug fixes
- Translation to other languages

---

## 🙏 Acknowledgments

Thanks to all contributors who make this project better!

---

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.
