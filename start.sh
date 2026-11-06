#!/bin/bash
set -e

cd /app/backend

echo "=== 1. Checking BaseX Database ==="
# Standalone basex: ensure DB exists (uses build-time data dir)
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

echo "=== 4. Setting BaseX server password ==="
# basexserver may start with default password "admin".
# Try both "admin" and "1234" as current password, set it to "1234".
basex -h 127.0.0.1 -p 1984 -U admin -P admin -c "ALTER PASSWORD admin 1234" 2>/dev/null && \
  echo "Password set from default (admin -> 1234)" || \
basex -h 127.0.0.1 -p 1984 -U admin -P 1234 -c "ALTER PASSWORD admin 1234" 2>/dev/null && \
  echo "Password already 1234, confirmed." || \
  echo "WARNING: Could not set basex password - check credentials"

echo "=== 5. Starting Express Backend ==="
exec node server.js