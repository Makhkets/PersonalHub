#!/bin/sh
set -e

echo "Waiting for database & applying schema..."
# db push is idempotent and avoids needing a migrations history for this project
npx prisma db push --skip-generate --accept-data-loss

echo "Starting Personal Hub API..."
exec node dist/server.js
