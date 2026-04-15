# Cursor MCP Server / Cursor MCP 服务器

A Model Context Protocol (MCP) server that exposes Cursor IDE functionality to AI agents like Hermes Agent.
通过 Model Context Protocol (MCP) 向 Hermes Agent 等 AI 代理暴露 Cursor IDE 功能的服务器。

---

## 🌍 语言 / Language

[English](#english) | [中文](#中文)

---

<a name="english"></a>
## English

### Features

- **Cursor Integration**: Open files, navigate code, and use Cursor's editor capabilities
- **File Operations**: Read and write files from the filesystem
- **Search**: Search files using ripgrep
- **Chat**: Open Cursor's AI chat window
- **Diff**: Compare two files in Cursor's diff view

### Available Tools

| Tool | Description | Use Case |
|------|-------------|----------|
| `cursor_chat` | Open Cursor chat window for AI conversation | Need AI assistance, code review, explanations |
| `cursor_open_file` | Open a file in Cursor editor (with optional line number) | View or edit specific file, jump to error line |
| `cursor_goto` | Jump to a specific file and line (format: `file:line`) | Quick navigation to code location |
| `cursor_diff` | Compare two files in diff view | Compare changes, review PR, debug |
| `cursor_add_folder` | Add a folder to Cursor workspace | Add project folder, organize workspace |
| `cursor_search_files` | Search for files using ripgrep | Find files by pattern, locate code |
| `cursor_read_file` | Read file content from filesystem | Get file content, analyze code |
| `cursor_write_file` | Write content to a file | Save code, create new files, modify configs |

### Installation

1. **Install Node.js dependencies**:
```bash
npm install
```

2. **Install ripgrep** (required for file search):

**macOS:**
```bash
brew install ripgrep
```

**Linux:**
```bash
sudo apt install ripgrep
# or
sudo yum install ripgrep
```

**Windows:**
```bash
scoop install ripgrep
# or
choco install ripgrep
```

### Usage

#### Option 1: With Hermes Agent (Recommended)

The server is already configured in your Hermes Agent config at `~/.hermes/config.yaml`:

```yaml
mcp_servers:
  cursor:
    command: "node"
    args: ["/path/to/your/Documents/code/cursor-mcp-server/index.js"]
    timeout: 120
```

Restart Hermes Agent to enable the tools:
```bash
hermes
```

#### Option 2: Standalone MCP Server

Run the server directly:
```bash
node index.js
```

### Quick Examples

#### Open a File
```bash
# Tell Hermes Agent:
"Open ~/Documents/code/project.js in Cursor"

# With line number:
"Open ~/Documents/code/project.js at line 42"
```

#### Search Files
```bash
# Search for pattern:
"Search for 'function' in ~/Documents/code"

# Search in specific directory:
"Find all files containing 'async' in ./src"
```

#### Compare Files
```bash
"Compare file1.js and file2.js in Cursor"
```

#### Open AI Chat
```bash
"Open Cursor chat window"
```

#### Read File Content
```bash
"Read the content of ~/Documents/config.json"
```

#### Write File
```bash
"Write 'console.log(\"Hello\")' to ~/Documents/test.js"
```

### Advanced Usage

#### Use Case 1: Debugging Workflow
```bash
# Step 1: Search for error
"Search for 'ERROR' in ./logs"

# Step 2: Open the file
"Open logs/error.log at line 50"

# Step 3: Read context
"Read lines 40-60 of logs/error.log"

# Step 4: Open Cursor chat for help
"Open Cursor chat window to analyze this error"
```

#### Use Case 2: Code Review
```bash
# Compare original and modified files
"Compare original.js and modified.js in Cursor"

# Read both files
"Read original.js"
"Read modified.js"

# Open Cursor to review changes
"Open modified.js in Cursor"
```

#### Use Case 3: Project Setup
```bash
# Add project folder
"Add ~/Documents/code/my-project to Cursor workspace"

# Open main file
"Open ~/Documents/code/my-project/index.js"

# Search for dependencies
"Search for 'import' in ~/Documents/code/my-project"
```

### Requirements

- **Node.js 18+**: Required to run the server
- **Cursor IDE installed**: Must have Cursor command-line tool available
- **ripgrep (rg)**: Required for file search functionality

### Development

#### Run with Hot Reload
```bash
npm run dev
```

#### Run Normally
```bash
npm start
```

#### Run Tests
```bash
node test-server.js
```

### Troubleshooting

#### "cursor command not found"
**Problem:** The `cursor` command is not in your PATH.

**Solution:**
```bash
# Check if Cursor is installed
which cursor

# If not found, add Cursor to PATH or reinstall
# macOS:
export PATH="/Applications/Cursor.app/Contents/Resources/app/bin:$PATH"
```

#### "rg command not found"
**Problem:** ripgrep is not installed.

**Solution:**
```bash
# Install ripgrep
brew install ripgrep  # macOS
sudo apt install ripgrep  # Linux
```

#### Tools not appearing in Hermes Agent
**Problem:** MCP tools are not available in Hermes Agent.

**Solution:**
1. Check config YAML indentation (must be correct YAML format)
2. Restart Hermes Agent completely
3. Check startup logs for connection errors
4. Verify the server path is correct
5. Run `hermes mcp list` to see if cursor server is registered

#### "Connection timeout" error
**Problem:** MCP server takes too long to respond.

**Solution:**
1. Increase timeout in config: `timeout: 300`
2. Check if Node.js is running properly
3. Verify the server file exists and is executable

### Configuration

Edit `~/.hermes/config.yaml` to customize:

```yaml
mcp_servers:
  cursor:
    command: "node"              # Command to run
    args: [
      "/path/to/cursor-mcp-server/index.js"
    ]                             # Arguments
    timeout: 120                   # Timeout in seconds
    env: {}                        # Environment variables (optional)
```

### Best Practices

1. **Use absolute paths** for file operations to avoid confusion
2. **Check file exists** before writing to avoid overwriting
3. **Use specific search patterns** to improve search speed
4. **Restart Hermes Agent** after config changes
5. **Keep server updated** by pulling latest changes
6. **Use line numbers** when opening files for precise navigation

### API Reference

#### cursor_chat
Opens Cursor's AI chat window for conversations and code assistance.

**Parameters:** None

**Example:**
```javascript
{
  "tool": "cursor_chat",
  "arguments": {}
}
```

#### cursor_open_file
Opens a file in Cursor editor.

**Parameters:**
- `path` (string, required): Path to the file
- `line` (number, optional): Line number to jump to

**Example:**
```javascript
{
  "tool": "cursor_open_file",
  "arguments": {
    "path": "/path/to/your/code/app.js",
    "line": 42
  }
}
```

#### cursor_goto
Opens Cursor at a specific file and line.

**Parameters:**
- `path` (string, required): Path in format `file:line`

**Example:**
```javascript
{
  "tool": "cursor_goto",
  "arguments": {
    "path": "/path/to/your/code/app.js:42"
  }
}
```

#### cursor_diff
Compares two files in Cursor's diff view.

**Parameters:**
- `file1` (string, required): Path to first file
- `file2` (string, required): Path to second file

**Example:**
```javascript
{
  "tool": "cursor_diff",
  "arguments": {
    "file1": "/path/to/your/code/original.js",
    "file2": "/path/to/your/code/modified.js"
  }
}
```

#### cursor_add_folder
Adds a folder to Cursor workspace.

**Parameters:**
- `path` (string, required): Path to the folder

**Example:**
```javascript
{
  "tool": "cursor_add_folder",
  "arguments": {
    "path": "/path/to/your/code/my-project"
  }
}
```

#### cursor_search_files
Searches for files using ripgrep.

**Parameters:**
- `pattern` (string, required): Search pattern (regex)
- `path` (string, optional): Path to search (defaults to current directory)

**Example:**
```javascript
{
  "tool": "cursor_search_files",
  "arguments": {
    "pattern": "function",
    "path": "/path/to/your/code"
  }
}
```

#### cursor_read_file
Reads file content from filesystem.

**Parameters:**
- `path` (string, required): Path to the file

**Example:**
```javascript
{
  "tool": "cursor_read_file",
  "arguments": {
    "path": "/path/to/your/code/config.json"
  }
}
```

#### cursor_write_file
Writes content to a file.

**Parameters:**
- `path` (string, required): Path to the file
- `content` (string, required): Content to write

**Example:**
```javascript
{
  "tool": "cursor_write_file",
  "arguments": {
    "path": "/path/to/your/code/test.js",
    "content": "console.log('Hello, World!');"
  }
}
```

### License

MIT

---

<a name="中文"></a>
## 中文

### 功能特性

- **Cursor 集成**：打开文件、导航代码、使用 Cursor 编辑器功能
- **文件操作**：读取和写入文件系统中的文件
- **搜索功能**：使用 ripgrep 搜索文件
- **AI 聊天**：打开 Cursor 的 AI 聊天窗口
- **文件比较**：在 Cursor 的差异视图中比较两个文件

### 可用工具

| 工具 | 描述 | 使用场景 |
|------|------|----------|
| `cursor_chat` | 打开 Cursor AI 聊天窗口 | 需要 AI 帮助、代码审查、解释说明 |
| `cursor_open_file` | 在 Cursor 中打开文件（可指定行号） | 查看或编辑特定文件、跳转到错误行 |
| `cursor_goto` | 跳转到指定文件和行（格式：`文件:行号`） | 快速导航到代码位置 |
| `cursor_diff` | 在差异视图中比较两个文件 | 比较更改、审查 PR、调试 |
| `cursor_add_folder` | 添加文件夹到 Cursor 工作区 | 添加项目文件夹、组织工作区 |
| `cursor_search_files` | 使用 ripgrep 搜索文件 | 按模式查找文件、定位代码 |
| `cursor_read_file` | 从文件系统读取文件内容 | 获取文件内容、分析代码 |
| `cursor_write_file` | 写入内容到文件 | 保存代码、创建新文件、修改配置 |

### 安装步骤

#### 1. 安装 Node.js 依赖

```bash
npm install
```

#### 2. 安装 ripgrep（文件搜索必需）

**macOS:**
```bash
brew install ripgrep
```

**Linux:**
```bash
sudo apt install ripgrep
# 或
sudo yum install ripgrep
```

**Windows:**
```bash
scoop install ripgrep
# 或
choco install ripgrep
```

### 使用方法

#### 选项 1：与 Hermes Agent 一起使用（推荐）

服务器已经配置在您的 Hermes Agent 配置文件中 `~/.hermes/config.yaml`：

```yaml
mcp_servers:
  cursor:
    command: "node"
    args: ["/path/to/your/Documents/code/cursor-mcp-server/index.js"]
    timeout: 120
```

重启 Hermes Agent 以启用工具：
```bash
hermes
```

#### 选项 2：独立运行 MCP 服务器

直接运行服务器：
```bash
node index.js
```

### 快速示例

#### 打开文件
```bash
# 对 Hermes Agent 说：
"在 Cursor 中打开 ~/Documents/code/project.js"

# 指定行号：
"在 Cursor 中打开 ~/Documents/code/project.js 的第 42 行"
```

#### 搜索文件
```bash
# 搜索模式：
"在 ~/Documents/code 中搜索 'function'"

# 在特定目录搜索：
"在 ./src 中查找包含 'async' 的所有文件"
```

#### 比较文件
```bash
"在 Cursor 中比较 file1.js 和 file2.js"
```

#### 打开 AI 聊天
```bash
"打开 Cursor 聊天窗口"
```

#### 读取文件内容
```bash
"读取 ~/Documents/config.json 的内容"
```

#### 写入文件
```bash
"把 'console.log(\"Hello\")' 写入 ~/Documents/test.js"
```

### 高级用法

#### 场景 1：调试工作流

```bash
# 步骤 1：搜索错误
"在 ./logs 中搜索 'ERROR'"

# 步骤 2：打开文件
"打开 logs/error.log 的第 50 行"

# 步骤 3：读取上下文
"读取 logs/error.log 的第 40-60 行"

# 步骤 4：打开 Cursor 聊天寻求帮助
"打开 Cursor 聊天窗口分析这个错误"
```

#### 场景 2：代码审查

```bash
# 比较原始和修改的文件
"在 Cursor 中比较 original.js 和 modified.js"

# 读取两个文件
"读取 original.js"
"读取 modified.js"

# 在 Cursor 中查看更改
"在 Cursor 中打开 modified.js"
```

#### 场景 3：项目设置

```bash
# 添加项目文件夹
"把 ~/Documents/code/my-project 添加到 Cursor 工作区"

# 打开主文件
"打开 ~/Documents/code/my-project/index.js"

# 搜索依赖项
"在 ~/Documents/code/my-project 中搜索 'import'"
```

#### 场景 4：批量文件操作

```bash
# 1. 查找所有配置文件
"搜索所有名为 'config' 的文件"

# 2. 读取第一个配置文件
"读取 ~/Documents/code/project1/config.json"

# 3. 修改配置
"把 '{\"debug\": true}' 写入 ~/Documents/code/project1/config.json"

# 4. 验证修改
"读取 ~/Documents/code/project1/config.json"
```

#### 场景 5：代码重构

```bash
# 1. 查找需要重构的函数
"搜索所有包含 'function calculate' 的文件"

# 2. 打开文件
"打开 ~/Documents/code/calculator.js"

# 3. 读取完整代码
"读取 ~/Documents/code/calculator.js"

# 4. 比较重构前后
"在 Cursor 中比较 calculator.js 和 calculator-new.js"
```

### 系统要求

- **Node.js 18+**：运行服务器所需
- **已安装 Cursor IDE**：必须可用 Cursor 命令行工具
- **ripgrep (rg)**：文件搜索功能必需

### 开发

#### 热重载模式运行
```bash
npm run dev
```

#### 正常运行
```bash
npm start
```

#### 运行测试
```bash
node test-server.js
```

### 故障排除

#### "cursor command not found"
**问题**：`cursor` 命令不在您的 PATH 中。

**解决方案**：
```bash
# 检查 Cursor 是否安装
which cursor

# 如果找不到，添加 Cursor 到 PATH 或重新安装
# macOS:
export PATH="/Applications/Cursor.app/Contents/Resources/app/bin:$PATH"
```

#### "rg command not found"
**问题**：ripgrep 未安装。

**解决方案**：
```bash
# 安装 ripgrep
brew install ripgrep  # macOS
sudo apt install ripgrep  # Linux
```

#### Hermes Agent 中没有显示工具
**问题**：MCP 工具在 Hermes Agent 中不可用。

**解决方案**：
1. 检查配置 YAML 缩进（必须是正确的 YAML 格式）
2. 完全重启 Hermes Agent
3. 检查启动日志中的连接错误
4. 验证服务器路径正确
5. 运行 `hermes mcp list` 查看 cursor 服务器是否已注册

#### "Connection timeout" 错误
**问题**：MCP 服务器响应时间过长。

**解决方案**：
1. 增加配置中的超时时间：`timeout: 300`
2. 检查 Node.js 是否正常运行
3. 验证服务器文件存在且可执行

#### 文件路径问题
**问题**：找不到文件或路径错误。

**解决方案**：
```bash
# 使用绝对路径
"打开 /path/to/your/Documents/code/project.js"

# 或从用户目录开始
"打开 ~/Documents/code/project.js"

# 不要使用相对路径（如 ./code/project.js）
```

### 配置说明

编辑 `~/.hermes/config.yaml` 来自定义：

```yaml
mcp_servers:
  cursor:
    command: "node"              # 运行命令
    args: [
      "/path/to/cursor-mcp-server/index.js"
    ]                             # 参数
    timeout: 120                   # 超时时间（秒）
    env: {}                        # 环境变量（可选）
```

**配置说明：**
- `command`：运行服务器的命令（通常是 `node`）
- `args`：服务器文件的完整路径数组
- `timeout`：超时时间（秒），默认 120 秒
- `env`：可选的环境变量对象

### 最佳实践

1. **使用绝对路径**进行文件操作，避免混淆
2. **写入前检查文件是否存在**，避免意外覆盖
3. **使用特定的搜索模式**提高搜索速度
4. **配置更改后重启 Hermes Agent**
5. **保持服务器更新**，拉取最新更改
6. **使用行号**打开文件以实现精确导航
7. **批量操作前先测试**单个文件操作
8. **使用 diff 比较文件**进行代码审查

### API 参考

#### cursor_chat
打开 Cursor 的 AI 聊天窗口，用于对话和代码辅助。

**参数：** 无

**示例：**
```javascript
{
  "tool": "cursor_chat",
  "arguments": {}
}
```

**用途：**
- 获取 AI 代码建议
- 解释复杂代码
- 调试帮助
- 代码重构建议

#### cursor_open_file
在 Cursor 编辑器中打开文件。

**参数：**
- `path`（字符串，必需）：文件路径
- `line`（数字，可选）：跳转到的行号

**示例：**
```javascript
{
  "tool": "cursor_open_file",
  "arguments": {
    "path": "/path/to/your/code/app.js",
    "line": 42
  }
}
```

**用途：**
- 查看文件内容
- 编辑代码
- 跳转到错误位置
- 查看特定代码段

#### cursor_goto
打开 Cursor 并跳转到指定文件和行。

**参数：**
- `path`（字符串，必需）：路径，格式为 `文件:行号`

**示例：**
```javascript
{
  "tool": "cursor_goto",
  "arguments": {
    "path": "/path/to/your/code/app.js:42"
  }
}
```

**用途：**
- 快速导航到特定位置
- 从日志跳转到错误代码
- 从搜索结果打开文件

#### cursor_diff
在 Cursor 的差异视图中比较两个文件。

**参数：**
- `file1`（字符串，必需）：第一个文件的路径
- `file2`（字符串，必需）：第二个文件的路径

**示例：**
```javascript
{
  "tool": "cursor_diff",
  "arguments": {
    "file1": "/path/to/your/code/original.js",
    "file2": "/path/to/your/code/modified.js"
  }
}
```

**用途：**
- 比较代码更改
- 审查 Pull Request
- 调试代码差异
- 回滚更改参考

#### cursor_add_folder
添加文件夹到 Cursor 工作区。

**参数：**
- `path`（字符串，必需）：文件夹路径

**示例：**
```javascript
{
  "tool": "cursor_add_folder",
  "arguments": {
    "path": "/path/to/your/code/my-project"
  }
}
```

**用途：**
- 添加新项目
- 组织工作区
- 管理多个项目

#### cursor_search_files
使用 ripgrep 搜索文件。

**参数：**
- `pattern`（字符串，必需）：搜索模式（正则表达式）
- `path`（字符串，可选）：搜索路径（默认当前目录）

**示例：**
```javascript
{
  "tool": "cursor_search_files",
  "arguments": {
    "pattern": "function",
    "path": "/path/to/your/code"
  }
}
```

**用途：**
- 查找函数定义
- 搜索变量引用
- 定位错误信息
- 查找特定代码片段

#### cursor_read_file
从文件系统读取文件内容。

**参数：**
- `path`（字符串，必需）：文件路径

**示例：**
```javascript
{
  "tool": "cursor_read_file",
  "arguments": {
    "path": "/path/to/your/code/config.json"
  }
}
```

**用途：**
- 查看配置文件
- 分析代码
- 读取日志
- 获取数据

#### cursor_write_file
写入内容到文件。

**参数：**
- `path`（字符串，必需）：文件路径
- `content`（字符串，必需）：要写入的内容

**示例：**
```javascript
{
  "tool": "cursor_write_file",
  "arguments": {
    "path": "/path/to/your/code/test.js",
    "content": "console.log('Hello, World!');"
  }
}
```

**用途：**
- 保存代码
- 创建新文件
- 修改配置
- 生成文件

### 常见问题 (FAQ)

#### Q: 如何检查服务器是否运行正常？

A: 运行测试脚本：
```bash
cd ~/Documents/code/cursor-mcp-server
node test-server.js
```

应该看到 "✅ All tests passed!"。

#### Q: Hermes Agent 中看不到 cursor 工具？

A: 检查步骤：
1. 运行 `hermes mcp list` 查看是否注册
2. 如果没有，重启 Hermes Agent
3. 检查 `~/.hermes/config.yaml` 中的路径是否正确

#### Q: 如何添加自定义工具？

A: 编辑 `index.js`，在 `TOOLS` 数组中添加新工具：
```javascript
{
  name: 'my_custom_tool',
  description: 'My custom tool description',
  inputSchema: {
    type: 'object',
    properties: {
      // 参数定义
    },
  },
}
```

然后在 `handleToolCall` 函数中添加处理逻辑。

#### Q: 服务器性能如何优化？

A: 优化建议：
1. 使用特定的搜索模式，避免过于宽泛
2. 增加超时时间如果服务器响应慢
3. 使用绝对路径而不是相对路径
4. 避免频繁的文件 I/O 操作

#### Q: 支持多用户吗？

A: 服务器本身不限制用户，但需要：
1. 每个用户有独立的配置文件
2. 每个用户有 Cursor IDE 的访问权限
3. 文件路径对每个用户都有效

### 许可证

MIT

---

## 获取帮助

如果遇到问题：
1. 查看 [故障排除](#故障排除) 部分
2. 运行 `node test-server.js` 检查服务器状态
3. 查看 [GitHub Issues](https://github.com/YOUR_USERNAME/cursor-mcp-server/issues)
4. 联系开发者

---

## 贡献

欢迎贡献！请：
1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

---

## 更新日志

### v1.0.0 (2026-04-15)
- ✅ 初始版本发布
- ✅ 8 个核心工具实现
- ✅ 完整的 MCP JSON-RPC 支持
- ✅ Hermes Agent 集成
- ✅ 中英双语文档
- ✅ 完整测试套件

---

## 路线图

### 计划中的功能
- [ ] Cursor AI 直接集成（通过 API）
- [ ] 工作区管理（列出/管理 Cursor 项目）
- [ ] 扩展控制（启用/禁用 Cursor 扩展）
- [ ] 代码执行（在 Cursor 终端中运行代码）
- [ ] Git 集成（通过 Cursor 提交/推送/拉取）
- [ ] 多语言支持（更多语言文档）
- [ ] 性能优化（缓存、并发处理）
- [ ] Web UI（可视化工具管理）
