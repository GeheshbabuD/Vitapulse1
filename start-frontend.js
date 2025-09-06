#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting VitaPulse Frontend Server...');

const frontend = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '3000'], {
  cwd: path.join(process.cwd(), 'client'),
  stdio: 'inherit',
  shell: true
});

frontend.on('error', (error) => {
  console.error('❌ Frontend server error:', error.message);
  process.exit(1);
});

frontend.on('exit', (code) => {
  if (code !== 0) {
    console.error(`❌ Frontend server exited with code ${code}`);
  }
  process.exit(code);
});

// Handle cleanup
process.on('SIGINT', () => {
  console.log('\n🛑 Stopping frontend server...');
  frontend.kill('SIGINT');
});

process.on('SIGTERM', () => {
  frontend.kill('SIGTERM');
});