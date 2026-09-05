const { runQuery } = require("./basex");

async function getAllRaags() {

    const query = `
        array {
            for $name in distinct-values(
                db:get("BhatkhandeDataset")//RAAG/RAAG_NAME
            )

            let $raag := (
                db:get("BhatkhandeDataset")//RAAG[
                    RAAG_NAME = $name
                ]
            )[1]

            let $compositionCount := count(
                db:get("BhatkhandeDataset")//RAAG/RAAG_NAME[
                    . = $name
                ]
            )

            return map {
                "name": string($raag/RAAG_NAME),
                "compositionCount": $compositionCount,
                "thaat": string($raag/THAAT),
                "jaati": string($raag/JAATI),
                "vadi": string($raag/VADI),
                "samvadi": string($raag/SAMVADI),
                "arohan": string($raag/AROHANA),
                "avarohan": string($raag/AVAROHANA),
                "pakad": string($raag/PAKAD)
            }
        }
    `;

    const result = await runQuery(query);

    return JSON.parse(result);
}

module.exports = {
    getAllRaags
};