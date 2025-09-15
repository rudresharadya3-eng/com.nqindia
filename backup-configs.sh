#!/bin/bash
# Backup important Expo config files with timestamp

BACKUP_DIR="./backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

mkdir -p $BACKUP_DIR

for FILE in package.json app.json eas.json
do
  if [ -f "$FILE" ]; then
    cp "$FILE" "$BACKUP_DIR/${FILE}_${TIMESTAMP}.bak"
    echo "✅ Backed up $FILE -> $BACKUP_DIR/${FILE}_${TIMESTAMP}.bak"
  else
    echo "⚠️ $FILE not found, skipping..."
  fi
done
