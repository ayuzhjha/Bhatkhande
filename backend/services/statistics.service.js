const { runQuery } = require("./basex");

const CANONICAL_SWARAS = ["s", "r", "R", "g", "G", "m", "M", "p", "d", "D", "n", "N"];

function buildPageRanges(sourceFiles) {
    const pages = sourceFiles
        .map((name) => {
            const match = String(name).match(/-(\d+)\.xml$/);
            return match ? parseInt(match[1], 10) : null;
        })
        .filter((n) => n !== null);

    if (pages.length === 0) {
        return { minPage: 0, maxPage: 0, buckets: [] };
    }

    const minPage = Math.min(...pages);
    const maxPage = Math.max(...pages);
    const step = 40;
    const start = Math.floor(minPage / step) * step;
    const buckets = [];

    for (let lo = start; lo <= maxPage; lo += step) {
        const hi = lo + step - 1;
        const count = pages.filter((p) => p >= lo && p <= hi).length;
        buckets.push({ range: `${lo}-${hi}`, count });
    }

    return { minPage, maxPage, buckets };
}

function analyzeContent(contents) {
    const counts = {};
    for (const s of CANONICAL_SWARAS) {
        counts[s] = 0;
    }

    let totalNotes = 0;
    let totalSymbols = 0;

    for (const cell of contents) {
        const str = String(cell || "");

        const supMatches = str.match(/<sup>/gi);
        if (supMatches) totalSymbols += supMatches.length;

        const cleaned = str.replace(/<[^>]+>/g, " ");

        const markMatches = cleaned.match(/[-@#$!()]/g);
        if (markMatches) totalSymbols += markMatches.length;

        const swaras = cleaned.match(/[sSrRgGmMpPdDnN]/g) || [];
        for (const sw of swaras) {
            const key = sw === "S" ? "s" : sw === "P" ? "p" : sw;
            if (counts[key] !== undefined) {
                counts[key] += 1;
                totalNotes += 1;
            }
        }
    }

    const noteFrequency = CANONICAL_SWARAS.map((note) => ({
        note,
        count: counts[note],
    }));

    return { noteFrequency, totalNotes, totalSymbols };
}

async function getDatasetStatistics() {
    const statsQuery = `
        let $comps := db:get("Bhatkhande")//COMPOSITION
        let $raags := db:get("Bhatkhande")//RAAGS/RAAG
        let $taals := db:get("Bhatkhande")//TAALS/TAAL
        return map {
            "totalCompositions": count($comps),
            "totalRaags": count($raags),
            "totalTaals": count(distinct-values($taals/TAAL_NAME)),
            "totalXMLFiles": count(db:get("Bhatkhande")),
            "notationSystem": string(($comps/INFO/NOTATION-SYSTEM)[1]),
            "publicationYear": string(($comps/INFO/YEAR)[1]),
            "totalLines": count($comps//LINE),
            "totalCols": count($comps//COL),
            "sourceFiles": array { $comps/SOURCE_FILE/string() },
            "raags": array {
                for $r in $raags
                return map {
                    "name": string($r/RAAG_NAME),
                    "thaat": string($r/THAAT),
                    "jaati": string($r/JAATI),
                    "vadi": string($r/VADI),
                    "samvadi": string($r/SAMVADI),
                    "arohana": string($r/AROHANA),
                    "avarohana": string($r/AVAROHANA),
                    "count": count($comps[RAAG_REF = $r/@id])
                }
            },
            "taalDistribution": array {
                for $name in distinct-values($taals/TAAL_NAME)
                let $ids := $taals[TAAL_NAME = $name]/@id
                let $cnt := count($comps[TAAL_REF = $ids])
                order by $cnt descending, $name
                return map {
                    "name": string($name),
                    "count": $cnt
                }
            },
            "jaatiDistribution": array {
                for $j in distinct-values($raags/JAATI)
                let $ids := $raags[JAATI = $j]/@id
                let $cnt := count($comps[RAAG_REF = $ids])
                order by $cnt descending, $j
                return map {
                    "name": string($j),
                    "count": $cnt
                }
            },
            "quality": map {
                "validXml": count($comps[INFO and SHEET and CATEGORY and RAAG_REF and TAAL_REF and RAAG_REF = $raags/@id and TAAL_REF = $taals/@id]),
                "completeMetadata": count($comps[INFO/TITLE != "" and INFO/COMPOSER != "" and INFO/NOTATION-SYSTEM != "" and INFO/YEAR != "" and INFO/GENRE != ""]),
                "missingPakad": count(for $c in $comps let $r := $raags[@id = $c/RAAG_REF] where normalize-space(string($r/PAKAD)) = "" return $c),
                "missingTaal": count($comps[not(TAAL_REF = $taals/@id)]),
                "emptySheets": count($comps[count(.//CONTENT) = 0])
            }
        }
    `;

    const contentQuery = `
        array { db:get("Bhatkhande")//COMPOSITION//CONTENT/string() }
    `;

    const [statsRaw, contentRaw] = await Promise.all([
        runQuery(statsQuery),
        runQuery(contentQuery),
    ]);

    const data = JSON.parse(statsRaw || "{}");
    const contents = JSON.parse(contentRaw || "[]");

    const sourceFiles = data.sourceFiles || [];
    const pageRanges = buildPageRanges(sourceFiles);
    const { noteFrequency, totalNotes, totalSymbols } = analyzeContent(contents);

    const totalCompositions = Number(data.totalCompositions || 0);
    const uniqueSourceCount = new Set(sourceFiles).size;
    const duplicates = Math.max(0, sourceFiles.length - uniqueSourceCount);

    return {
        overview: {
            totalCompositions,
            totalRaags: Number(data.totalRaags || 0),
            totalTaals: Number(data.totalTaals || 0),
            totalXMLFiles: Number(data.totalXMLFiles || 0),
            raagNames: (data.raags || []).map((r) => r.name),
            minPage: pageRanges.minPage,
            maxPage: pageRanges.maxPage,
            notationSystem: data.notationSystem || "Bhatkhande",
            publicationYear: data.publicationYear || "1923",
        },
        raagDistribution: data.raags || [],
        taalDistribution: data.taalDistribution || [],
        jaatiDistribution: data.jaatiDistribution || [],
        raagSummary: data.raags || [],
        notationElements: [
            {
                element: "Notes (Swar)",
                description: "Total swar occurrences across all compositions",
                count: totalNotes,
            },
            {
                element: "Cols (Vibhaag Cells)",
                description: "Total <COL> notation cells across all sheets",
                count: Number(data.totalCols || 0),
            },
            {
                element: "Lines",
                description: "Total <LINE> elements across all compositions",
                count: Number(data.totalLines || 0),
            },
            {
                element: "Symbols (Ornaments/Marks)",
                description: "Sustains (-), grace tags (<sup>), and ornament marks",
                count: totalSymbols,
            },
        ],
        noteFrequency,
        pageRanges,
        dataQuality: {
            totalCompositions,
            validXml: Number(data.quality?.validXml || 0),
            completeMetadata: Number(data.quality?.completeMetadata || 0),
            missingPakad: Number(data.quality?.missingPakad || 0),
            missingTaal: Number(data.quality?.missingTaal || 0),
            duplicates,
            emptySheets: Number(data.quality?.emptySheets || 0),
        },
    };
}

module.exports = {
    getDatasetStatistics,
};
