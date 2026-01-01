#!/usr/bin/env node

/**
 * Installation Verification Script
 * Checks if all required files and directories exist
 */

const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;

// Define required structure
const requiredFiles = [
  // Root files
  'README.md',
  'QUICKSTART.md',
  'API.md',
  'FILE_STRUCTURE.md',
  'GITHUB_SETUP.md',
  'PROJECT_SUMMARY.md',
  'TESTING.md',
  'package.json',
  '.gitignore',

  // Backend
  'backend/server.js',
  'backend/package.json',
  'backend/.env.example',
  'backend/.gitignore',

  // Backend - Controllers
  'backend/controllers/authController.js',
  'backend/controllers/documentController.js',
  'backend/controllers/queryController.js',

  // Backend - Models
  'backend/models/User.js',
  'backend/models/Document.js',
  'backend/models/Query.js',

  // Backend - Routes
  'backend/routes/authRoutes.js',
  'backend/routes/documentRoutes.js',
  'backend/routes/queryRoutes.js',

  // Backend - Middleware
  'backend/middleware/authMiddleware.js',

  // Backend - Utils
  'backend/utils/textExtractor.js',
  'backend/utils/aiHelper.js',

  // Frontend
  'frontend/package.json',
  'frontend/.env.example',
  'frontend/.gitignore',
  'frontend/public/index.html',

  // Frontend - Src
  'frontend/src/index.js',
  'frontend/src/App.js',

  // Frontend - Components
  'frontend/src/components/Login.js',
  'frontend/src/components/Signup.js',
  'frontend/src/components/Dashboard.js',
  'frontend/src/components/Search.js',
  'frontend/src/components/History.js',

  // Frontend - Utils
  'frontend/src/utils/api.js',

  // Frontend - Styles
  'frontend/src/styles/index.css'
];

const requiredDirs = [
  'backend',
  'backend/controllers',
  'backend/models',
  'backend/routes',
  'backend/middleware',
  'backend/utils',
  'backend/uploads',
  'frontend',
  'frontend/public',
  'frontend/src',
  'frontend/src/components',
  'frontend/src/utils',
  'frontend/src/styles'
];

console.log('\n╔════════════════════════════════════════════════════════════╗');
console.log('║   Document Intelligence Hub - Installation Verification     ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

let allGood = true;

// Check directories
console.log('📁 Checking directories...');
requiredDirs.forEach((dir) => {
  const fullPath = path.join(projectRoot, dir);
  const exists = fs.existsSync(fullPath);
  const icon = exists ? '✅' : '❌';
  console.log(`${icon} ${dir}`);
  if (!exists) allGood = false;
});

// Check files
console.log('\n📄 Checking files...');
requiredFiles.forEach((file) => {
  const fullPath = path.join(projectRoot, file);
  const exists = fs.existsSync(fullPath);
  const icon = exists ? '✅' : '❌';
  console.log(`${icon} ${file}`);
  if (!exists) allGood = false;
});

// Check file sizes
console.log('\n📊 Checking file sizes...');
const criticalFiles = [
  { path: 'backend/server.js', minSize: 1000 },
  { path: 'backend/package.json', minSize: 500 },
  { path: 'frontend/src/App.js', minSize: 800 },
  { path: 'frontend/package.json', minSize: 400 },
  { path: 'README.md', minSize: 5000 }
];

criticalFiles.forEach((file) => {
  const fullPath = path.join(projectRoot, file.path);
  if (fs.existsSync(fullPath)) {
    const stats = fs.statSync(fullPath);
    const size = stats.size;
    const ok = size >= file.minSize ? '✅' : '⚠️';
    console.log(`${ok} ${file.path} (${size} bytes)`);
    if (size < file.minSize) {
      console.log(`   ⚠️  Warning: File might be incomplete`);
      allGood = false;
    }
  }
});

// Recommendations
console.log('\n📝 Next Steps:\n');
console.log('1. Backend Setup:');
console.log('   cd backend');
console.log('   npm install');
console.log('   cp .env.example .env');
console.log('   # Edit .env with your MongoDB URI and OpenAI key');
console.log('   npm start\n');

console.log('2. Frontend Setup (new terminal):');
console.log('   cd frontend');
console.log('   npm install');
console.log('   npm start\n');

console.log('3. Documentation:');
console.log('   - README.md        - Complete documentation');
console.log('   - QUICKSTART.md    - Quick start guide');
console.log('   - API.md           - API endpoints');
console.log('   - TESTING.md       - Testing guide\n');

// Summary
console.log('╔════════════════════════════════════════════════════════════╗');
if (allGood) {
  console.log('║                    ✅ ALL CHECKS PASSED                       ║');
  console.log('║           Project structure is complete and ready!           ║');
} else {
  console.log('║                   ⚠️  SOME ISSUES FOUND                       ║');
  console.log('║                   Please review the items above               ║');
}
console.log('╚════════════════════════════════════════════════════════════╝\n');

process.exit(allGood ? 0 : 1);
