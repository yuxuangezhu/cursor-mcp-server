#!/usr/bin/env node

/**
 * Cursor MCP Server - Simplified Version
 *
 * @author yuxuan
 * @license MIT
 *
 * Direct MCP JSON-RPC implementation without heavy SDK dependencies
 */

import { spawn, exec } from 'child_process';
import { promisify } from 'util';
import { readFile, writeFile } from 'fs/promises';

const execAsync = promisify(exec);

// Tool definitions
const TOOLS = [
  {
    name: 'cursor_chat',
    description: 'Open Cursor chat window for AI conversation',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'cursor_open_file',
    description: 'Open a file in Cursor editor',
    inputSchema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: 'Path to the file to open',
        },
        line: {
          type: 'number',
          description: 'Line number to jump to (optional)',
        },
      },
      required: ['path'],
    },
  },
  {
    name: 'cursor_goto',
    description: 'Open Cursor at a specific file and line (format: file:line)',
    inputSchema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: 'Path in format: file:line',
        },
      },
      required: ['path'],
    },
  },
  {
    name: 'cursor_diff',
    description: 'Compare two files in Cursor diff view',
    inputSchema: {
      type: 'object',
      properties: {
        file1: {
          type: 'string',
          description: 'Path to first file',
        },
        file2: {
          type: 'string',
          description: 'Path to second file',
        },
      },
      required: ['file1', 'file2'],
    },
  },
  {
    name: 'cursor_add_folder',
    description: 'Add a folder to Cursor workspace',
    inputSchema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: 'Path to folder to add',
        },
      },
      required: ['path'],
    },
  },
  {
    name: 'cursor_search_files',
    description: 'Search for files using ripgrep',
    inputSchema: {
      type: 'object',
      properties: {
        pattern: {
          type: 'string',
          description: 'Search pattern (regex)',
        },
        path: {
          type: 'string',
          description: 'Path to search (optional, defaults to current directory)',
        },
      },
      required: ['pattern'],
    },
  },
  {
    name: 'cursor_read_file',
    description: 'Read file content',
    inputSchema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: 'Path to file to read',
        },
      },
      required: ['path'],
    },
  },
  {
    name: 'cursor_write_file',
    description: 'Write content to a file',
    inputSchema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: 'Path to file to write',
        },
        content: {
          type: 'string',
          description: 'Content to write',
        },
      },
      required: ['path', 'content'],
    },
  },
];

// Message buffer for JSON-RPC protocol
let messageBuffer = '';

// Handle incoming data from stdin
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  messageBuffer += chunk;
  processMessages();
});

function processMessages() {
  const lines = messageBuffer.split('\n');
  messageBuffer = lines.pop() || ''; // Keep incomplete message in buffer

  for (const line of lines) {
    if (!line.trim()) continue;
    try {
      const message = JSON.parse(line);
      handleMessage(message);
    } catch (error) {
      sendError(null, -32700, 'Parse error', error.message);
    }
  }
}

// Handle JSON-RPC messages
async function handleMessage(message) {
  const { id, method, params } = message;

  try {
    switch (method) {
      case 'initialize':
        await handleInitialize(id, params);
        break;
      case 'tools/list':
        await handleToolsList(id);
        break;
      case 'tools/call':
        await handleToolCall(id, params);
        break;
      case 'shutdown':
        handleShutdown(id);
        break;
      case 'notifications/initialized':
        // Client is ready
        break;
      default:
        sendError(id, -32601, 'Method not found', `Unknown method: ${method}`);
    }
  } catch (error) {
    sendError(id, -32603, 'Internal error', error.message);
  }
}

// Initialize
async function handleInitialize(id, params) {
  sendResponse(id, {
    protocolVersion: '2024-11-05',
    capabilities: {
      tools: {},
    },
    serverInfo: {
      name: 'cursor-mcp-server',
      version: '1.0.0',
    },
  });
}

// List tools
async function handleToolsList(id) {
  sendResponse(id, {
    tools: TOOLS,
  });
}

// Call tool
async function handleToolCall(id, params) {
  const { name, arguments: args } = params;

  try {
    let result;
    switch (name) {
      case 'cursor_chat':
        result = await handleCursorChat(args);
        break;
      case 'cursor_open_file':
        result = await handleCursorOpenFile(args);
        break;
      case 'cursor_goto':
        result = await handleCursorGoto(args);
        break;
      case 'cursor_diff':
        result = await handleCursorDiff(args);
        break;
      case 'cursor_add_folder':
        result = await handleCursorAddFolder(args);
        break;
      case 'cursor_search_files':
        result = await handleCursorSearchFiles(args);
        break;
      case 'cursor_read_file':
        result = await handleCursorReadFile(args);
        break;
      case 'cursor_write_file':
        result = await handleCursorWriteFile(args);
        break;
      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    sendResponse(id, {
      content: [
        {
          type: 'text',
          text: result,
        },
      ],
    });
  } catch (error) {
    sendError(id, -32602, 'Invalid params', error.message);
  }
}

// Shutdown
function handleShutdown(id) {
  sendResponse(id, null);
  setTimeout(() => process.exit(0), 100);
}

// Send JSON-RPC response
function sendResponse(id, result) {
  const response = {
    jsonrpc: '2.0',
    id,
    result,
  };
  process.stdout.write(JSON.stringify(response) + '\n');
}

// Send JSON-RPC error
function sendError(id, code, message, data) {
  const error = {
    jsonrpc: '2.0',
    id,
    error: {
      code,
      message,
      ...(data && { data }),
    },
  };
  process.stdout.write(JSON.stringify(error) + '\n');
}

// Tool implementations
async function handleCursorChat(args) {
  try {
    const { stdout, stderr } = await execAsync('cursor --chat');
    return `Cursor chat window opened\n${stderr || ''}`;
  } catch (error) {
    throw new Error(`Failed to open chat: ${error.message}`);
  }
}

async function handleCursorOpenFile(args) {
  const { path, line } = args;
  let command = `cursor "${path}"`;
  if (line) {
    command = `cursor --goto "${path}:${line}"`;
  }
  try {
    const { stdout, stderr } = await execAsync(command);
    return `File opened in Cursor: ${path}${line ? ` at line ${line}` : ''}\n${stderr || ''}`;
  } catch (error) {
    throw new Error(`Failed to open file: ${error.message}`);
  }
}

async function handleCursorGoto(args) {
  const { path } = args;
  try {
    const { stdout, stderr } = await execAsync(`cursor --goto "${path}"`);
    return `Opened in Cursor: ${path}\n${stderr || ''}`;
  } catch (error) {
    throw new Error(`Failed to goto: ${error.message}`);
  }
}

async function handleCursorDiff(args) {
  const { file1, file2 } = args;
  try {
    const { stdout, stderr } = await execAsync(`cursor -d "${file1}" "${file2}"`);
    return `Diff view opened for:\n  File 1: ${file1}\n  File 2: ${file2}\n${stdout || ''}`;
  } catch (error) {
    throw new Error(`Failed to open diff: ${error.message}`);
  }
}

async function handleCursorAddFolder(args) {
  const { path } = args;
  try {
    const { stdout, stderr } = await execAsync(`cursor -a "${path}"`);
    return `Folder added to Cursor: ${path}\n${stderr || ''}`;
  } catch (error) {
    throw new Error(`Failed to add folder: ${error.message}`);
  }
}

async function handleCursorSearchFiles(args) {
  const { pattern, path: searchPath = '.' } = args;
  try {
    const { stdout, stderr } = await execAsync(`rg "${pattern}" "${searchPath}" -l`);
    if (stderr && !stderr.includes('No matches found')) {
      throw new Error(stderr);
    }
    return `Search results for "${pattern}":\n${stdout || 'No matches found'}`;
  } catch (error) {
    throw new Error(`Search failed: ${error.message}`);
  }
}

async function handleCursorReadFile(args) {
  const { path } = args;
  try {
    const content = await readFile(path, 'utf-8');
    return content;
  } catch (error) {
    throw new Error(`Failed to read file: ${error.message}`);
  }
}

async function handleCursorWriteFile(args) {
  const { path, content } = args;
  try {
    await writeFile(path, content, 'utf-8');
    return `Successfully wrote to: ${path}`;
  } catch (error) {
    throw new Error(`Failed to write file: ${error.message}`);
  }
}

// Start server
console.error('Cursor MCP Server running on stdio');
