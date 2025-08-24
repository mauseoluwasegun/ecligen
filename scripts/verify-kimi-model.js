#!/usr/bin/env node

/**
 * Verification script for Kimi K2 model integration
 * This script checks that the model is properly configured and integrated
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Kimi K2 Model Integration...\n');

// Check 1: Model configuration exists
console.log('1. Checking model configuration...');
try {
  const modelsConfigPath = path.join(__dirname, '../config/models.ts');
  const modelsConfig = fs.readFileSync(modelsConfigPath, 'utf8');
  
  if (modelsConfig.includes('moonshotai/kimi-k2:free')) {
    console.log('   ✅ Model configuration found');
    
    // Check specific properties
    const checks = [
      { prop: 'modelName: "Kimi K2"', desc: 'Display name' },
      { prop: 'provider: "openrouter"', desc: 'Provider' },
      { prop: 'canReason: true', desc: 'Reasoning capability' },
      { prop: 'canUseTools: true', desc: 'Tool usage capability' },
      { prop: 'icon: "kimi"', desc: 'Icon reference' },
      { prop: 'availableWhen: "always"', desc: 'Availability' },
      { prop: 'apiKeyEnv: "OPENROUTER_API_KEY"', desc: 'API key environment variable' }
    ];
    
    checks.forEach(check => {
      if (modelsConfig.includes(check.prop)) {
        console.log(`   ✅ ${check.desc}: configured correctly`);
      } else {
        console.log(`   ❌ ${check.desc}: missing or incorrect`);
      }
    });
  } else {
    console.log('   ❌ Model configuration not found');
  }
} catch (error) {
  console.log('   ❌ Error reading models configuration:', error.message);
}

// Check 2: Icon exists
console.log('\n2. Checking icon configuration...');
try {
  const iconsPath = path.join(__dirname, '../components/ui/icons.tsx');
  const iconsContent = fs.readFileSync(iconsPath, 'utf8');
  
  if (iconsContent.includes('kimi: (props: IconProps)')) {
    console.log('   ✅ Kimi icon found in Icons component');
    
    // Check for key icon elements
    const iconChecks = [
      { element: 'linearGradient id="kimi-gradient"', desc: 'Gradient definition' },
      { element: 'circle cx="128" cy="128"', desc: 'Background circle' },
      { element: 'rect x="80" y="80"', desc: 'K letter vertical line' },
      { element: 'path.*Q180 110', desc: 'Moon/crescent accent' }
    ];
    
    iconChecks.forEach(check => {
      const regex = new RegExp(check.element);
      if (regex.test(iconsContent)) {
        console.log(`   ✅ ${check.desc}: present`);
      } else {
        console.log(`   ❌ ${check.desc}: missing`);
      }
    });
  } else {
    console.log('   ❌ Kimi icon not found');
  }
} catch (error) {
  console.log('   ❌ Error reading icons file:', error.message);
}

// Check 3: README documentation
console.log('\n3. Checking documentation...');
try {
  const readmePath = path.join(__dirname, '../README.md');
  const readmeContent = fs.readFileSync(readmePath, 'utf8');
  
  if (readmeContent.includes('Kimi K2')) {
    console.log('   ✅ Kimi K2 mentioned in README');
  } else {
    console.log('   ❌ Kimi K2 not documented in README');
  }
  
  if (readmeContent.includes('OPENROUTER_API_KEY=your_openrouter_key_here  # Required for DeepSeek R1, Qwen3 235B A22B, and Kimi K2')) {
    console.log('   ✅ API key documentation updated');
  } else {
    console.log('   ❌ API key documentation needs updating');
  }
} catch (error) {
  console.log('   ❌ Error reading README:', error.message);
}

// Check 4: Test page exists
console.log('\n4. Checking test page...');
try {
  const testPagePath = path.join(__dirname, '../test-pages/test-kimi-model/page.tsx');
  if (fs.existsSync(testPagePath)) {
    console.log('   ✅ Test page created');
    
    const testContent = fs.readFileSync(testPagePath, 'utf8');
    if (testContent.includes('moonshotai/kimi-k2:free')) {
      console.log('   ✅ Test page references correct model ID');
    } else {
      console.log('   ❌ Test page model ID incorrect');
    }
  } else {
    console.log('   ❌ Test page not found');
  }
} catch (error) {
  console.log('   ❌ Error checking test page:', error.message);
}

// Check 5: Provider integration
console.log('\n5. Checking provider integration...');
try {
  const libModelsPath = path.join(__dirname, '../lib/models.ts');
  const libModelsContent = fs.readFileSync(libModelsPath, 'utf8');
  
  if (libModelsContent.includes('case "openrouter"')) {
    console.log('   ✅ OpenRouter provider case exists');
  } else {
    console.log('   ❌ OpenRouter provider case missing');
  }
  
  if (libModelsContent.includes('createOpenRouter')) {
    console.log('   ✅ OpenRouter SDK integration found');
  } else {
    console.log('   ❌ OpenRouter SDK integration missing');
  }
} catch (error) {
  console.log('   ❌ Error checking provider integration:', error.message);
}

console.log('\n🎉 Verification complete!');
console.log('\n📋 Summary:');
console.log('   - Model ID: moonshotai/kimi-k2:free');
console.log('   - Display Name: Kimi K2');
console.log('   - Provider: OpenRouter');
console.log('   - Category: Reasoning (due to canReason: true)');
console.log('   - Capabilities: Reasoning ✅, Tools ✅, Web Search ❌, Vision ❌');
console.log('   - Availability: Always (with OPENROUTER_API_KEY)');
console.log('   - Test Page: /test-pages/test-kimi-model');
console.log('\n🚀 The Kimi K2 model should now be available in the model selection dropdown!');
