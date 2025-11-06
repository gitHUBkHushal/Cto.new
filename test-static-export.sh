#!/bin/bash

# Test script for static export functionality
echo "🚀 Testing static export functionality..."

# Test 1: Basic export without base path
echo "📋 Test 1: Basic export without base path"
cd web
npm run export > /dev/null 2>&1

if [ -d "out" ] && [ -f "out/index.html" ]; then
    echo "✅ Basic export successful"
else
    echo "❌ Basic export failed"
    exit 1
fi

# Test 2: Export with base path
echo "📋 Test 2: Export with base path"
NEXT_PUBLIC_BASE_PATH="/test-repo" npm run export > /dev/null 2>&1

if grep -q "/test-repo/" out/index.html; then
    echo "✅ Base path export successful"
else
    echo "❌ Base path export failed"
    exit 1
fi

# Test 3: Check all required pages exist
echo "📋 Test 3: Checking all required pages"
required_pages=("index.html" "about/index.html" "services/index.html" "contact/index.html")
all_pages_exist=true

for page in "${required_pages[@]}"; do
    if [ -f "out/$page" ]; then
        echo "✅ $page exists"
    else
        echo "❌ $page missing"
        all_pages_exist=false
    fi
done

if [ "$all_pages_exist" = true ]; then
    echo "✅ All required pages exist"
else
    echo "❌ Some pages are missing"
    exit 1
fi

# Cleanup
rm -rf out .next

echo "🎉 All tests passed! Static export is working correctly."