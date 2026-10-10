const { runQuery } = require("./basex");

async function getDashboardStats() {

    const countCompositionQuery = `
        count(db:get("Bhatkhande")//COMPOSITION)
    `;

    const countRaagQuery = `
         count(distinct-values(db:get("Bhatkhande")//RAAG/RAAG_NAME))
    `;

    const countTaalQuery = `
        count(distinct-values(db:get("Bhatkhande")//TAAL/TAAL_NAME))
    `;

    const countXMLQuery = `
        count(db:get("Bhatkhande"))
    `;

    //raag distribution query

    const raagDistributionQuery = `
    array {
    for $raag in db:get("Bhatkhande")//RAAG/RAAG_NAME
    let $name := normalize-space(string($raag))
    let $count := count(
        db:get("Bhatkhande")//COMPOSITION[
            normalize-space(string(CATEGORY)) = $name
        ]
    )
    return map {
        "name": $name,
        "count": $count
    }
}`;

    const totalCompositions = await runQuery(countCompositionQuery);
    const totalRaags = await runQuery(countRaagQuery);
    const totalTaals = await runQuery(countTaalQuery);
    const totalXMLFiles = await runQuery(countXMLQuery);
    const raagDistributionResult = await runQuery(raagDistributionQuery);
    const raagDistribution = JSON.parse(raagDistributionResult);

    // const validity = 98;

    //actual validity based on req fields and valid raag taal 

    const validityQuery = `
    let $compositions := db:get("Bhatkhande")//COMPOSITION
    let $raags := db:get("Bhatkhande")//RAAGS/RAAG
    let $taals := db:get("Bhatkhande")//TAALS/TAAL

    let $total := count($compositions)

    let $valid := count(
        $compositions[
            INFO
            and SHEET
            and CATEGORY
            and RAAG_REF
            and TAAL_REF
            and RAAG_REF = $raags/@id
            and TAAL_REF = $taals/@id
        ]
    )

    return
        if ($total = 0)
        then 0
        else round($valid div $total * 100)`;

    const validityResult = await runQuery(validityQuery);
    const validity = Number(validityResult);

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