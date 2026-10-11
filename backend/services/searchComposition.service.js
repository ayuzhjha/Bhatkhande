const { runQuery } = require("./basex");

async function searchOptions() {
    //search box
    const raags = `array{distinct-values(db:get("Bhatkhande")//RAAGS/RAAG/RAAG_NAME)}`;

    const taals = `array{distinct-values(db:get("Bhatkhande")//TAALS/TAAL/TAAL_NAME)}`;

    const vadi = `array{distinct-values(db:get("Bhatkhande")//RAAGS/RAAG/VADI)}`;

    const samvadi = `array{distinct-values(db:get("Bhatkhande")//RAAGS/RAAG/SAMVADI)}`;

    const thaats = `array{distinct-values(db:get("Bhatkhande")//RAAGS/RAAG/THAAT)}`;

    const jaatis = `array{distinct-values(db:get("Bhatkhande")//RAAGS/RAAG/JAATI)}`;

    const notations = `array{db:get("Bhatkhande")//COMPOSITION/NOTATION_REF}`;

    const raagOptions = await runQuery(raags);
    const taalOptions = await runQuery(taals);
    const vadiOptions = await runQuery(vadi);
    const samvadiOptions = await runQuery(samvadi);
    const thaatOptions = await runQuery(thaats);
    const jaatiOptions = await runQuery(jaatis);
    const notationOptions = await runQuery(notations);

    return {
        raag: JSON.parse(raagOptions || "[]"),
        taal: JSON.parse(taalOptions || "[]"),
        vadi: JSON.parse(vadiOptions || "[]"),
        samvadi: JSON.parse(samvadiOptions || "[]"),
        thaat: JSON.parse(thaatOptions || "[]"),
        jaati: JSON.parse(jaatiOptions || "[]"),
        notation: notationOptions ? JSON.parse(notationOptions) : ["Bhatkhande", "Paluskar"]
    };


}

async function searchCompositions(filters) {
    const { raag, taal, vadi, thaat, yearFrom, yearTo } = filters;

    const values = {
        raag: filters.raag || "",
        taal: filters.taal || "",
        vadi: filters.vadi || "",
        samvadi: filters.samvadi || "",
        thaat: filters.thaat || "",
        jaati: filters.jaati || "",
    };

    const query = `declare variable $raag external := "";
                    declare variable $taal external := "";
                    declare variable $vadi external := "";
                    declare variable $samvadi external := "";
                    declare variable $thaat external := "";
                    declare variable $jaati external := "";

                    for $c in db:get("Bhatkhande")//COMPOSITION
                    let $r := db:get("Bhatkhande")//RAAG[@id = $c/RAAG_REF]
                    let $t := db:get("Bhatkhande")//TAAL[@id = $c/TAAL_REF]

                    where
                    ($raag = "" or $r/RAAG_NAME = $raag)
                    and ($taal = "" or $t/TAAL_NAME = $taal)
                    and ($vadi = "" or $r/VADI = $vadi)
                    and ($samvadi = "" or $r/SAMVADI = $samvadi)
                    and ($thaat = "" or $r/THAAT = $thaat)
                    and ($jaati = "" or $r/JAATI = $jaati)

                    return map
                        {
                            "fileName": tokenize(base-uri($c), '/')[last()],
                            "raag": string($r/RAAG_NAME),
                            "taal": string($t/TAAL_NAME),
                            "taalDetail": concat(string($t/TAAL_NAME), " (", string($t/MAATRA), " Matra)"),
                            "vadi": string($r/VADI),
                            "samvadi": string($r/SAMVADI),
                            "thaat": string($r/THAAT),
                            "jaati": string($r/JAATI),
                            "jaatiDetail": concat(string($r/JAATI), " - ", string($r/JAATI)),
                            "arohana": string($r/AROHANA),
                            "avarohana": string($r/AVAROHANA),
                            "pakad": string($r/PAKAD),
                            "notationSystem": string($c/INFO/NOTATION-SYSTEM),
                            "pageNo": string($c/INFO/PAGE-NO),
                            "year": string($c/INFO/YEAR),
                            "content": array {
                                $c/SHEET/LINES/LINE/ROW/COL/CONTENT/string()
                            }
                            }`
    const compositionResult = await runQuery(query, values);

    const raw = (compositionResult || "").trim();
    if (!raw) return [];
    return JSON.parse(`[${raw.replace(/}\s*{/g, '},{')}]`);

}

module.exports = { searchOptions, searchCompositions };
