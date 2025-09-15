#!/bin/bash
set -e

echo "📦 Backing up src folder..."
mkdir -p backups
cp -r src backups/src_backup_$(date +%s) || true

echo "🧹 Cleaning junk files..."
rm -rf src_backupvvvvvvvvvvvvvv || true
rm -f fix-*.sh.save* || true

echo "📂 Creating clean folder structure..."
mkdir -p assets src/components src/screens src/navigation src/services src/context src/hooks src/utils

echo "🖼 Moving assets..."
mv *.png assets/ 2>/dev/null || true
mv src/**/*.png assets/ 2>/dev/null || true

echo "📦 Flattening nested src/src/src folders..."
find src -type d -name "src" -exec sh -c 'mv "$1"/* src/; rm -rf "$1"' _ {} \; 2>/dev/null || true

echo "⚙️ Recreating index.js..."
cat > index.js <<'EOF'
import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);
EOF

echo "⚙️ Recreating App.js..."
cat > App.js <<'EOF'
import React from 'react';
import { View, Text } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Hello NQINDIA 👋</Text>
    </View>
  );
}
EOF

echo "🧹 Cleaning old installs..."
rm -rf node_modules package-lock.json || true

echo "📦 Installing fresh dependencies..."
npm install

echo "✅ Structure fixed! Run your app with: npx expo start"
