#!/usr/bin/env node

const { spawn } = require('child_process');
const { existsSync } = require('fs');
const path = require('path');

async function runCommand(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    console.log(`\n🔄 Running: ${command} ${args.join(' ')}`);
    
    const proc = spawn(command, args, {
      stdio: 'inherit',
      shell: true,
      ...options
    });

    proc.on('error', reject);
    proc.on('exit', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Command failed with exit code ${code}`));
      }
    });
  });
}

async function main() {
  try {
    console.log('🏥 VitaPulse Heart Rate Monitor - Setup & Start');
    console.log('=' .repeat(50));

    // Check if node_modules exists
    if (!existsSync('node_modules')) {
      console.log('📦 Installing dependencies...');
      await runCommand('npm', ['install']);
      console.log('✅ Dependencies installed successfully!');
    } else {
      console.log('✅ Dependencies already installed');
    }

    console.log('\n🚀 Starting VitaPulse application...');
    console.log('📝 Instructions:');
    console.log('   - Backend will start on http://localhost:5000');
    console.log('   - Frontend will start on http://localhost:3000');
    console.log('   - Use Ctrl+C to stop the servers');
    
    // Start backend
    console.log('\n🔧 Starting backend server...');
    const backend = spawn('node', ['start-backend.js'], {
      stdio: 'inherit',
      detached: false
    });

    // Wait a moment for backend to start
    setTimeout(() => {
      console.log('\n🎨 Starting frontend server...');
      const frontend = spawn('node', ['start-frontend.js'], {
        stdio: 'inherit',
        detached: false
      });

      // Handle cleanup
      process.on('SIGINT', () => {
        console.log('\n🛑 Shutting down VitaPulse...');
        backend.kill('SIGINT');
        frontend.kill('SIGINT');
        process.exit(0);
      });

    }, 3000);

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
  }
}

main();