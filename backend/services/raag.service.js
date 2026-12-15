const { runQuery } = require("./basex");

const CANONICAL_SWARAS = ["s", "r", "R", "g", "G", "m", "M", "p", "d", "D", "n", "N"];

function parsePage(sourceFile) {
    const match = String(sourceFile || "").match(/-(\d+)\.xml$/);
    return match ? parseInt(match[1], 10) : "-";
}

function buildNoteDistribution(contents) {
    const counts = {};
    for (const s of CANONICAL_SWARAS) counts[s] = 0;

    for (const cell of contents) {
        const cleaned = String(cell || "").replace(/<[^>]+>/g, " ");
        const swaras = cleaned.match(/[sSrRgGmMpPdDnN]/g) || [];
        for (const sw of swaras) {
            const key = sw === "S" ? "s" : sw === "P" ? "p" : sw;
            if (counts[key] !== undefined) {
                counts[key] += 1;
            }
        }
    }

    const maxVal = Math.max(1, ...Object.values(counts));
    return CANONICAL_SWARAS
        .filter((s) => counts[s] > 0)
        .map((note) => ({
            note,
            count: counts[note],
            value: Math.max(5, Math.round((counts[note] / maxVal) * 100)),
        }));
}

async function getAllRaags() {

    const query = `
        array {
            for $name in distinct-values(
                db:get("Bhatkhande")//RAAG/RAAG_NAME
            )

            let $raag := (
                db:get("Bhatkhande")//RAAG[
                    RAAG_NAME = $name
                ]
            )[1]

            let $comps := db:get("Bhatkhande")//COMPOSITION[
                RAAG_REF = $raag/@id
            ]

            let $topCompositions := subsequence(
                for $c in $comps
                let $t := db:get("Bhatkhande")//TAAL[@id = $c/TAAL_REF]
                let $len := count($c//CONTENT)
                order by $len descending, base-uri($c)
                return map {
                    "name": tokenize(base-uri($c), '/')[last()],
                    "sourceFile": string($c/SOURCE_FILE),
                    "taal": string($t/TAAL_NAME),
                    "maatra": number($t/MAATRA)
                },
                1, 5
            )

            return map {
                "name": string($raag/RAAG_NAME),
                "compositionCount": count($comps),
                "thaat": string($raag/THAAT),
                "jaati": string($raag/JAATI),
                "vadi": string($raag/VADI),
                "samvadi": string($raag/SAMVADI),
                "arohan": string($raag/AROHANA),
                "avarohana": string($raag/AVAROHANA),
                "pakad": string($raag/PAKAD),
                "notation": string(($comps/INFO/NOTATION-SYSTEM)[1]),
                "year": string(($comps/INFO/YEAR)[1]),
                "sourceFiles": array { $comps/SOURCE_FILE/string() },
                "topCompositions": array { $topCompositions },
                "contents": array { $comps//CONTENT/string() }
            }
        }
    `;

    const result = await runQuery(query);
    const raags = JSON.parse(result || "[]");

    return raags.map((r) => {
        const pageNums = (r.sourceFiles || [])
            .map((sf) => parsePage(sf))
            .filter((n) => typeof n === "number");

        const pages =
            pageNums.length > 0
                ? `${Math.min(...pageNums)} - ${Math.max(...pageNums)}`
                : "-";

        const topCompositions = (r.topCompositions || []).map((c) => ({
            name: c.name,
            taal: c.taal,
            maatra: c.maatra,
            page: parsePage(c.sourceFile),
        }));

        const notes = buildNoteDistribution(r.contents || []);

        return {
            name: r.name,
            compositionCount: r.compositionCount,
            thaat: r.thaat,
            jaati: r.jaati,
            vadi: r.vadi,
            samvadi: r.samvadi,
            arohan: r.arohan,
            avarohana: r.avarohana,
            pakad: r.pakad,
            notation: r.notation || "Bhatkhande",
            year: r.year || "1923",
            pages,
            topCompositions,
            notes,
        };
    });
}

module.exports = {
    getAllRaags
};
