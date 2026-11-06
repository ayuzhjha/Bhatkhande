#!/bin/bash
set -e

cd /app/backend

echo "=== 1. Checking BaseX Database ==="
basex -c "ALTER PASSWORD admin 1234" 2>/dev/null || true

if ! basex -c "OPEN Bhatkhande" > /dev/null 2>&1; then
    echo "Creating Bhatkhande database..."
    basex -c "CREATE DB Bhatkhande /app/dataset"
fi
echo "Bhatkhande database verified."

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
    if (attempts >= 60) {
      console.error("Timeout waiting for BaseX server after 60s.");
      process.exit(1);
    }
    setTimeout(check, 1000);
  });
}
check();
'

echo "=== 4. Starting Express Backend ==="
exec node server.js