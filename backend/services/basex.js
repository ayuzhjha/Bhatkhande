const basex = require("basex");

function runQuery(queryString) {
    return new Promise((resolve, reject) => {

        const session = new basex.Session(
            "localhost",
            1984,
            "admin",
            "1234"
        );

        const query = session.query(queryString);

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