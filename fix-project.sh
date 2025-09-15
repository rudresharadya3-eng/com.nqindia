#!/bin/bash
# =========================================================
# Fix Project Structure + Imports Script
# Author: ChatGPT
# =========================================================

echo "📂 Backing up current src/ to src_backup/..."
cp -r src src_backup

echo "📁 Creating clean folder structure..."
mkdir -p src/{screens,components,navigation,context,services,utils,hooks,styles,assets}

# ---------------------------
# Move files into right places
# ---------------------------
echo "📌 Moving Screens..."
find ./src -type f -name "*Screen.js" -exec mv {} ./src/screens/ \;

echo "📌 Moving Components..."
find ./src -type f -name "*Component.js" -exec mv {} ./src/components/ \;

echo "📌 Moving Navigation..."
find ./src -type f -name "*Navigator.js" -exec mv {} ./src/navigation/ \;

echo "📌 Moving Context..."
find ./src -type f -name "*Context.js" -exec mv {} ./src/context/ \;

echo "📌 Moving Services..."
find ./src -type f \( -name "api.js" -o -name "firebase.js" \) -exec mv {} ./src/services/ \;

echo "📌 Moving Utils..."
find ./src -type f -name "*util*.js" -exec mv {} ./src/utils/ \;

echo "📌 Moving Hooks..."
find ./src -type f -name "use*.js" -exec mv {} ./src/hooks/ \;

echo "📌 Moving Styles..."
find ./src -type f -name "*style*.js" -exec mv {} ./src/styles/ \;

echo "📌 Moving Assets..."
find ./src -type f \( -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" -o -name "*.svg" -o -name "*.ttf" -o -name "*.ico" \) -exec mv {} ./src/assets/ \;

# ---------------------------
# Clean nested src folders
# ---------------------------
echo "🧹 Cleaning up nested src folders..."
find ./src -type d -path "*/src/src*" -exec rm -rf {} + 2>/dev/null

# ---------------------------
# Fix import paths
# ---------------------------
echo "🔍 Fixing import paths..."

for file in $(find . -type f \( -name "*.js" -o -name "*.jsx" -o -name "*.ts" -o -name "*.tsx" \)); do
  echo "⚡ Fixing imports in $file"
  
  # Remove duplicate src/src/src...
  sed -i 's/src\/src\/src\/src/src/g' "$file"
  sed -i 's/src\/src\/src/src/g' "$file"
  sed -i 's/src\/src/src/g' "$file"

  # Clean up long relative paths
  sed -i 's/\.\.\/\.\.\/\.\.\/src/..\/src/g' "$file"
  sed -i 's/\.\.\/\.\.\/src/..\/src/g' "$file"
  sed -i 's/\.\.\/src/src/g' "$file"
done

echo "✅ Project structure and imports fixed!"
echo "👉 Backup saved in src_backup/"
chmod +x fix-project.sh
./fix-project.sh
