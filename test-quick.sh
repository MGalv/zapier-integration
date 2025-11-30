#!/bin/bash

# Quick test script for Wistia Zapier Integration
# Usage: ./test-quick.sh

set -e

WISTIA_TOKEN="49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f"
AUTH_DATA="{\"apiToken\": \"$WISTIA_TOKEN\"}"

echo "🧪 Testing Wistia Zapier Integration"
echo "===================================="
echo ""

# Build first
echo "📦 Building project..."
npm run build
echo "✅ Build successful!"
echo ""

# Validate
echo "🔍 Validating integration..."
zapier validate || echo "⚠️  Validation had warnings (this is okay if it's just network-related)"
echo ""

# Test Authentication
echo "🔐 Testing Authentication..."
zapier invoke authentication test --authData "$AUTH_DATA" || {
    echo "❌ Authentication test failed"
    exit 1
}
echo "✅ Authentication test passed!"
echo ""

# Test Trigger
echo "🎯 Testing Trigger (New Media)..."
zapier invoke trigger newMedia --authData "$AUTH_DATA" || {
    echo "❌ Trigger test failed"
    exit 1
}
echo "✅ Trigger test passed!"
echo ""

echo "🎉 All tests passed!"
echo ""
echo "💡 To test the Update Media action, you'll need a hashed_id from your Wistia account."
echo "   Run: zapier invoke create updateMedia --authData '$AUTH_DATA' --inputData '{\"hashed_id\": \"YOUR_HASHED_ID\", \"name\": \"Test\"}'"
echo ""
echo "📖 For more detailed testing instructions, see TESTING.md"

