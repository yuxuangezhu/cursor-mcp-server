#!/usr/bin/env node

/**
 * Simple verification that Cursor MCP Server can be launched
 */

import { spawn } from 'child_process';

console.log('🚀 Launching Cursor MCP Server...\n');

const server = spawn('node', ['index.js'], {
  cwd: '/Users/yuxuan/Documents/code/cursor-mcp-server',
  stdio: ['pipe', 'pipe', 'inherit'],
});

// Send initialization request
const initRequest = JSON.stringify({
  jsonrpc: '2.0',
  id: 1,
  method: 'initialize',
  params: {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: {
      name: 'test-client',
      version: '1.0.0',
    },
  },
}) + '\n';

// Send list tools request
const listToolsRequest = JSON.stringify({
  jsonrpc: '2.0',
  id: 2,
  method: 'tools/list',
}) + '\n';

let serverOutput = '';
let toolsReceived = false;

server.stdout.on('data', (data) => {
  const output = data.toString();
  serverOutput += output;

  // Check if we received tool list
  if (output.includes('cursor_open_file') || output.includes('cursor_chat')) {
    toolsReceived = true;
  }

  console.log('📡 Server output:', output.trim());
});

server.stderr.on('data', (data) => {
  console.error('❌ Server error:', data.toString());
});

setTimeout(() => {
  console.log('\n📋 Verification:');
  console.log(toolsReceived ? '✅ MCP Server is working!' : '❌ MCP Server did not respond correctly');

  if (serverOutput.includes('Cursor MCP Server running')) {
    console.log('✅ Server started successfully');
  }

  server.kill();
  process.exit(toolsReceived ? 0 : 1);
}, 3000);

// Send requests
setTimeout(() => {
  server.stdin.write(initRequest);
}, 500);

setTimeout(() => {
  server.stdin.write(listToolsRequest);
}, 1000);
