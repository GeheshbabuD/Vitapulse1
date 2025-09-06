#!/usr/bin/env node

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Starting VitaPulse Frontend Server...');

const frontend = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '3000'], {
  cwd: path.join(__dirname, 'client'),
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