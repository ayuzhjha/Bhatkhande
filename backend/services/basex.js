const basex = require("basex");

function runQuery(queryString, bindings = {}) {
    return new Promise((resolve, reject) => {
        let session;
        try {
            session = new basex.Session(
                process.env.BASEX_HOST || "127.0.0.1",
                parseInt(process.env.BASEX_PORT || "1984"),
                process.env.BASEX_USR || "admin",
                process.env.BASEX_PASS || "1234"
            );
        } catch (err) {
            return reject(err);
        }

        session.on("error", (err) => {
            console.error("BaseX session socket error:", err);
            reject(err);
        });

        const query = session.query(queryString);
        for (const [key, value] of Object.entries(bindings)) {
            query.bind(key, String(value));
        }

        query.execute((err, result) => {
            if (err) {
                query.close(() => {
                    session.close();
                });
                reject(err);
                return;
            }

            query.close(() => {
                session.close();
            });

            resolve(result.result);
        });
    });
}

module.exports = { runQuery };
