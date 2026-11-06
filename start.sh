#!/bin/bash
set -e

echo "=== Starting BaseX Server in background ==="
basexserver -S

sleep 2

echo "=== Initializing BaseX User & Database ==="
basex -c "ALTER PASSWORD admin 1234" 2>/dev/null || true

if ! basex -c "OPEN Bhatkhande" > /dev/null 2>&1; then
    echo "Creating Bhatkhande database from /app/dataset..."
    basex -c "CREATE DB Bhatkhande /app/dataset"
    echo "Database created successfully!"
else
    echo "Bhatkhande database is ready."
fi

echo "=== Starting Express Backend ==="
exec node server.js