const { runQuery } = require("./basex");

async function getDashboardStats() {

    const countCompositionQuery = `
        count(db:get("BhatkhandeDataset"))
    `;

    const countRaagQuery = `
         count(distinct-values(db:get("BhatkhandeDataset")//RAAG/RAAG_NAME))
    `;

    const countTaalQuery = `
        count(distinct-values(db:get("BhatkhandeDataset")//TAAL/TAAL_NAME))
    `;

    const countXMLQuery = `
        count(db:get("BhatkhandeDataset"))
    `;

    const compositionResult = await runQuery(countCompositionQuery);
    const raagResult = await runQuery(countRaagQuery);
    const taalResult = await runQuery(countTaalQuery);
    const xmlResult = await runQuery(countXMLQuery);

    const validity = 98;
    const publication = 1923;

    return {
        countComposition: compositionResult,
        countRaag: raagResult,
        countTaal: taalResult,
        countXML: xmlResult,
        validity,
        publication
    };
}

module.exports = {
    getDashboardStats
};