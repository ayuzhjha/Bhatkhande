#!/bin/bash
set -e

cd /app/backend

echo "=== 1. Checking BaseX Data Directory ==="
echo "BASEX_PATH: $BASEX_PATH"
ls -la "$BASEX_PATH/" 2>/dev/null || echo "WARNING: BASEX_PATH dir not found!"
ls -la "$BASEX_PATH/data/" 2>/dev/null || true

echo "=== 2. Checking BaseX Database ==="
if ! basex -c "OPEN Bhatkhande" > /dev/null 2>&1; then
    echo "Creating Bhatkhande database..."
    basex -c "CREATE DB Bhatkhande /app/dataset"
fi
echo "Bhatkhande database verified."

echo "=== 3. Starting BaseX Server in background ==="
basexserver &

echo "=== 4. Waiting for BaseX Server on port 1984 ==="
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

echo "=== 5. Testing BaseX credentials ==="
node -e '
const basex = require("basex");
const passwords = ["1234", "admin", ""];
let idx = 0;
function tryNext() {
  if (idx >= passwords.length) {
    console.error("FATAL: No working password found for basexserver!");
    process.exit(1);
  }
  const pwd = passwords[idx++];
  const session = new basex.Session("127.0.0.1", 1984, "admin", pwd);
  session.on("connect", () => {
    console.log("Connected with password: " + pwd);
    session.execute("SHOW USERS", (err, result) => {
      if (err) { console.error("Query error:", err); tryNext(); return; }
      console.log("Basex auth OK. Users:", result.result);
      session.close();
      process.exit(0);
    });
  });
  session.on("error", (err) => {
    console.log("Failed with password [" + pwd + "]:", err);
    tryNext();
  });
}
tryNext();
' 2>&1 || true

echo "=== 6. Starting Express Backend ==="
exec node server.js