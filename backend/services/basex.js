
const basex = require("basex");

function runQuery(queryString, bindings = {}) {
    return new Promise((resolve, reject) => {
        const session = new basex.Session(
            process.env.BASEX_HOST || "localhost",
            parseInt(process.env.BASEX_PORT || "1984"),
            process.env.BASEX_USR || "admin",
            process.env.BASEX_PASS || "1234"
        );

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
