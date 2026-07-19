#!/bin/bash

# Deploy portfolio to GitHub Pages
# This script builds the project and pushes to gh-pages branch

set -e

echo "🚀 Building portfolio..."
npm run build

echo ""
echo "📤 Deploying to GitHub Pages..."

# Clear any existing gh-pages cache to avoid conflicts
rm -rf node_modules/.cache/gh-pages 2>/dev/null || true

# Deploy using gh-pages package
# This will clone the repo, checkout gh-pages branch, replace files, and push
npx gh-pages -d dist --nojekyll

echo ""
echo "✅ Deployment complete!"
echo "🌐 Your portfolio is live at: https://mkerney.github.io"
echo ""
echo "Note: It may take a minute for changes to appear on GitHub Pages."
echo "If you see MIME type errors, wait 5 minutes for the cache to clear."
