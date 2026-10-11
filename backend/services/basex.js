
const basex = require("basex");

function runQuery(queryString, bindings = {}) {
    return new Promise((resolve, reject) => {
        const session = new basex.Session(
            "localhost",
            1984,
            "admin",
            "1234"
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
