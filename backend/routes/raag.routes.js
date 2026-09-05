const { runQuery } = require("./basex");

async function getAllRaags() {

    const query = `
        //XQuery
    `;

    const result = await runQuery(query);

    return result;
}

module.exports = {
    getAllRaags
};