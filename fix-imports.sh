#!/bin/bash
echo "✅ Hello! The script is working."#!/bin/bash
# =========================================================
# Fix Import Paths Script
# Cleans up ../../src/src/... to proper ./src/ references
# =========================================================

echo "🔍 Searching for broken imports..."

# Loop through all JS/TS files
for file in $(find . -type f \( -name "*.js" -o -name "*.jsx" -o -name "*.ts" -o -name "*.tsx" \)); do
  echo "⚡ Fixing imports in $file"

  # Replace multiple src/src/src with just src
  sed -i 's/src\/src\/src\/src/src/g' "$file"
  sed -i 's/src\/src\/src/src/g' "$file"
  sed -i 's/src\/src/src/g' "$file"

  # Replace long relative paths with cleaner ones
  sed -i 's/\.\.\/\.\.\/\.\.\/src/..\/src/g' "$file"
  sed -i 's/\.\.\/\.\.\/src/..\/src/g' "$file"
  sed -i 's/\.\.\/src/src/g' "$file"
done

echo "✅ All import paths have been fixed!"
