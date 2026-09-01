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

//raag distribution query

    const raagDistributionQuery = `
    array {
        for $raag in distinct-values(
            db:get("BhatkhandeDataset")//RAAG/RAAG_NAME
        )
        let $count := count(
            db:get("BhatkhandeDataset")//RAAG/RAAG_NAME[. = $raag]
        )
        return map {
            "name": $raag,
            "count": $count
        }
    }
`;

    const totalCompositions = await runQuery(countCompositionQuery);
    const totalRaags = await runQuery(countRaagQuery);
    const totalTaals = await runQuery(countTaalQuery);
    const totalXMLFiles = await runQuery(countXMLQuery);
    const raagDistributionResult = await runQuery(raagDistributionQuery);
    const raagDistribution = JSON.parse(raagDistributionResult);

    const validity = 98;
    const publication = 1923;

    return {
        totalComposition: Number(totalCompositions),
        totalRaags: Number(totalRaags),
        totalTaals: Number(totalTaals),
        totalXMLFiles: Number(totalXMLFiles),
        raagDistribution: raagDistribution,
        validity,
        publication
    };
}

module.exports = {
    getDashboardStats
};