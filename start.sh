#!/bin/bash
set -e

echo "=== 1. Initializing BaseX User & Database ==="
basex -c "ALTER PASSWORD admin 1234" 2>/dev/null || true

if ! basex -c "OPEN Bhatkhande" > /dev/null 2>&1; then
    echo "Creating Bhatkhande database from /app/dataset..."
    basex -c "CREATE DB Bhatkhande /app/dataset"
    echo "Database created successfully!"
else
    echo "Bhatkhande database is ready."
fi

echo "=== 2. Starting BaseX Server in background ==="
basexserver &

echo "=== 3. Waiting for BaseX Server on port 1984 ==="
node -e '
const net = require("net");
let attempts = 0;
function check() {
  attempts++;
  const s = net.createConnection({ port: 1984, host: "127.0.0.1" });
  s.on("connect", () => {
    console.log("BaseX Server is listening on port 1984!");
    s.destroy();
    process.exit(0);
  });
  s.on("error", () => {
    if (attempts >= 30) {
      console.error("Timeout waiting for BaseX server after 30s.");
      process.exit(1);
    }
    setTimeout(check, 1000);
  });
}
check();
'

echo "=== 4. Starting Express Backend ==="
exec node server.js