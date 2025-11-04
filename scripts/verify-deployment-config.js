#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying deployment configuration...\n');

// Check required files
const requiredFiles = [
  'package.json',
  'next.config.js',
  'vercel.json',
  'tsconfig.json',
  '.gitignore'
];

console.log('📁 Checking required files:');
let allFilesExist = true;

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`  ✅ ${file}`);
  } else {
    console.log(`  ❌ ${file} - Missing!`);
    allFilesExist = false;
  }
});

// Check package.json scripts
console.log('\n📜 Checking package.json scripts:');
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const requiredScripts = ['dev', 'build', 'start', 'export'];
  
  requiredScripts.forEach(script => {
    if (packageJson.scripts && packageJson.scripts[script]) {
      console.log(`  ✅ ${script}: ${packageJson.scripts[script]}`);
    } else {
      console.log(`  ❌ ${script} - Missing!`);
      allFilesExist = false;
    }
  });
} catch (error) {
  console.log('  ❌ Error reading package.json');
  allFilesExist = false;
}

// Check vercel.json configuration
console.log('\n⚙️  Checking vercel.json configuration:');
try {
  const vercelConfig = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
  
  const requiredVercelFields = [
    { field: 'version', expected: 2 },
    { field: 'buildCommand', expected: 'pnpm build' },
    { field: 'outputDirectory', expected: '.next' },
    { field: 'framework', expected: 'nextjs' }
  ];
  
  requiredVercelFields.forEach(({ field, expected }) => {
    if (vercelConfig[field] === expected) {
      console.log(`  ✅ ${field}: ${expected}`);
    } else {
      console.log(`  ❌ ${field}: Expected "${expected}", got "${vercelConfig[field]}"`);
      allFilesExist = false;
    }
  });
} catch (error) {
  console.log('  ❌ Error reading vercel.json');
  allFilesExist = false;
}

// Check next.config.js for static export
console.log('\n🏗️  Checking next.config.js for static export:');
try {
  const nextConfig = fs.readFileSync('next.config.js', 'utf8');
  
  if (nextConfig.includes("output: 'export'")) {
    console.log('  ✅ Static export configured');
  } else {
    console.log('  ❌ Static export not configured');
    allFilesExist = false;
  }
  
  if (nextConfig.includes("distDir: 'out'")) {
    console.log('  ✅ Output directory set to "out"');
  } else {
    console.log('  ❌ Output directory not set to "out"');
    allFilesExist = false;
  }
} catch (error) {
  console.log('  ❌ Error reading next.config.js');
  allFilesExist = false;
}

// Check if docs directory exists
console.log('\n📚 Checking documentation:');
if (fs.existsSync('docs/deployment.md')) {
  console.log('  ✅ docs/deployment.md exists');
} else {
  console.log('  ❌ docs/deployment.md missing');
  allFilesExist = false;
}

// Check if out directory can be created (test static export)
console.log('\n🚀 Testing static export capability:');
if (fs.existsSync('out')) {
  console.log('  ✅ Static export directory exists');
  
  // Check for key files
  const keyFiles = ['index.html', '404.html'];
  keyFiles.forEach(file => {
    if (fs.existsSync(`out/${file}`)) {
      console.log(`  ✅ ${file} generated`);
    } else {
      console.log(`  ⚠️  ${file} not found (run 'pnpm export' to generate)`);
    }
  });
} else {
  console.log('  ⚠️  Static export directory not found (run "pnpm export" to generate)');
}

console.log('\n' + '='.repeat(50));
if (allFilesExist) {
  console.log('🎉 All configuration checks passed!');
  console.log('\nNext steps:');
  console.log('1. Link repository to Vercel: vercel link');
  console.log('2. Test build: pnpm build');
  console.log('3. Test static export: pnpm export');
  console.log('4. Deploy to Vercel: vercel --prod');
} else {
  console.log('❌ Some configuration checks failed. Please fix the issues above.');
}

process.exit(allFilesExist ? 0 : 1);