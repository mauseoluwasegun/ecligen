#!/usr/bin/env node

// Direct test of EXA web search functionality
// Run with: node test-web-search-direct.js

const { config } = require('dotenv');
config({ path: '.env.local' });

async function testWebSearch() {
  console.log('🧪 Testing EXA Web Search...');
  
  // Check environment variable
  const apiKey = process.env.EXA_API_KEY;
  console.log('🔑 API Key Status:', apiKey ? 'Present' : 'Missing');
  
  if (!apiKey) {
    console.error('❌ EXA_API_KEY not found in environment');
    return;
  }
  
  try {
    // Try to import and use exa-js
    const Exa = require('exa-js').default || require('exa-js');
    console.log('📦 EXA package imported successfully');
    
    const exa = new Exa(apiKey);
    console.log('🔧 EXA client initialized');
    
    // Test a simple search
    console.log('🔍 Testing search...');
    const result = await exa.searchAndContents('test query', {
      numResults: 2,
      text: { maxCharacters: 500 }
    });
    
    console.log('✅ Search successful!');
    console.log('📊 Results:', {
      count: result.results?.length || 0,
      firstTitle: result.results?.[0]?.title || 'No results'
    });
    
  } catch (error) {
    console.error('❌ Error during test:', error.message);
    console.error('📋 Full error:', error);
  }
}

testWebSearch().catch(console.error);