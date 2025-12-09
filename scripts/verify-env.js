/**
 * Environment Verification Script
 * Verifies that environment variables are correctly loaded for the target environment
 */

const fs = require('fs');
const path = require('path');

const environments = ['development', 'staging', 'production'];

console.log('🔍 Environment Variables Verification\n');
console.log('═'.repeat(60));

// Get current environment
const currentEnv = process.env.NODE_ENV || 'development';
const appEnv = process.env.NEXT_PUBLIC_ENVIRONMENT || 'not set';

console.log(`\n📌 Current Configuration:`);
console.log(`   NODE_ENV: ${currentEnv}`);
console.log(`   NEXT_PUBLIC_ENVIRONMENT: ${appEnv}`);
console.log(`   API URL: ${process.env.NEXT_PUBLIC_API_URL || 'not set'}`);
console.log(`   Database: ${process.env.DATABASE_NAME || 'not set'}`);
console.log(`   Auth URL: ${process.env.NEXTAUTH_URL || 'not set'}`);

// Security checks
console.log(`\n🔒 Security Checks:`);
const securityChecks = {
  'JWT_SECRET is set': !!process.env.JWT_SECRET,
  'NEXTAUTH_SECRET is set': !!process.env.NEXTAUTH_SECRET,
  'DATABASE_URL is set': !!process.env.DATABASE_URL,
  'Using production secrets': currentEnv === 'production' && 
    !process.env.JWT_SECRET?.includes('dev')
};

Object.entries(securityChecks).forEach(([check, passed]) => {
  console.log(`   ${passed ? '✅' : '❌'} ${check}`);
});

// Check for .env files
console.log(`\n📁 Environment Files:`);
environments.forEach(env => {
  const filePath = path.join(process.cwd(), `.env.${env}`);
  const exists = fs.existsSync(filePath);
  console.log(`   ${exists ? '✅' : '❌'} .env.${env}`);
});

const exampleExists = fs.existsSync(path.join(process.cwd(), '.env.example'));
console.log(`   ${exampleExists ? '✅' : '❌'} .env.example`);

// Feature flags
console.log(`\n🚩 Feature Flags:`);
console.log(`   Analytics: ${process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true' ? '✅' : '❌'}`);
console.log(`   Debug: ${process.env.NEXT_PUBLIC_ENABLE_DEBUG === 'true' ? '✅' : '❌'}`);
console.log(`   Maintenance: ${process.env.NEXT_PUBLIC_ENABLE_MAINTENANCE_MODE === 'true' ? '⚠️' : '❌'}`);

console.log('\n' + '═'.repeat(60));
console.log('✨ Verification Complete\n');

// Exit with error if critical checks fail
if (!process.env.JWT_SECRET || !process.env.NEXTAUTH_SECRET) {
  console.error('❌ Critical secrets are missing! Check your environment configuration.');
  process.exit(1);
}

process.exit(0);
