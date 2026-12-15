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
    // Sanitize paging inputs
    const page = Math.max(parseInt(filters.page) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(filters.pageSize) || 5, 1), 100); // cap at 100

    const values = {
        raag: filters.raag || "",
        taal: filters.taal || "",
        vadi: filters.vadi || "",
        samvadi: filters.samvadi || "",
        thaat: filters.thaat || "",
        jaati: filters.jaati || "",
        searchText: (filters.searchText || "").trim(),
        onlyWithPakad: filters.onlyWithPakad ? "true" : "",
        page,
        pageSize,
    };

    const query = `
        declare variable $raag external := "";
        declare variable $taal external := "";
        declare variable $vadi external := "";
        declare variable $samvadi external := "";
        declare variable $thaat external := "";
        declare variable $jaati external := "";
        declare variable $searchText external := "";
        declare variable $onlyWithPakad external := "";
        declare variable $page external := 1;
        declare variable $pageSize external := 5;

        (: 1. filter + sort ALL matches (cheap: only keeps references) :)
        let $matches :=
            for $c in db:get("Bhatkhande")//COMPOSITION
            let $r := db:get("Bhatkhande")//RAAG[@id = $c/RAAG_REF]
            let $t := db:get("Bhatkhande")//TAAL[@id = $c/TAAL_REF]
            let $q := lower-case(normalize-space($searchText))
            where
                ($raag = "" or $r/RAAG_NAME = $raag)
                and ($taal = "" or $t/TAAL_NAME = $taal)
                and ($vadi = "" or $r/VADI = $vadi)
                and ($samvadi = "" or $r/SAMVADI = $samvadi)
                and ($thaat = "" or $r/THAAT = $thaat)
                and ($jaati = "" or $r/JAATI = $jaati)
                and ($onlyWithPakad != "true" or normalize-space(string($r/PAKAD)) != "")
                and ($q = "" or contains(lower-case(string($r/RAAG_NAME)), $q) or contains(lower-case(string($r/PAKAD)), $q) or contains(lower-case(normalize-space(string-join($c//CONTENT, " "))), $q))
            order by base-uri($c)
            return $c

        (: 2. count, then cut out only the requested page :)
        let $total := count($matches)
        let $offset := (xs:integer($page) - 1) * xs:integer($pageSize)
        let $slice := subsequence($matches, $offset + 1, xs:integer($pageSize))

        (: 3. build output only for the rows on this page :)
        return map {
            "total": $total,
            "results": array {
                for $c in $slice
                let $r := db:get("Bhatkhande")//RAAG[@id = $c/RAAG_REF]
                let $t := db:get("Bhatkhande")//TAAL[@id = $c/TAAL_REF]
                return map {
                    "fileName": tokenize(base-uri($c), '/')[last()],
                    "raag": string($r/RAAG_NAME),
                    "taal": string($t/TAAL_NAME),
                    "vadi": string($r/VADI),
                    "samvadi": string($r/SAMVADI),
                    "thaat": string($r/THAAT),
                    "jaati": string($r/JAATI),
                    "year": string($c/INFO/YEAR)
                }
            }
        }`;

    const raw = await runQuery(query, values);
    const data = JSON.parse(raw || '{"total":0,"results":[]}');

    return {
        results: data.results,
        total: data.total,
        page,
        pageSize,
        totalPages: Math.ceil(data.total / pageSize),
    };
}
async function getCompositionByFileName(fileName) {
    const query = `
        declare variable $fileName external := "";

        let $c := (db:get("Bhatkhande")[ends-with(base-uri(.), "/" || $fileName)]//COMPOSITION)[1]
        let $r := db:get("Bhatkhande")//RAAG[@id = $c/RAAG_REF]
        let $t := db:get("Bhatkhande")//TAAL[@id = $c/TAAL_REF]
        return if (empty($c)) then map { "found": 0 } else map {
            "found": 1,
            "fileName": $fileName,
            "raag": string($r/RAAG_NAME),
            "taal": string($t/TAAL_NAME),
            "taalDetail": concat(string($t/TAAL_NAME), " (", string($t/MAATRA), " Matra)"),
            "vadi": string($r/VADI),
            "samvadi": string($r/SAMVADI),
            "thaat": string($r/THAAT),
            "jaati": string($r/JAATI),
            "arohana": string($r/AROHANA),
            "avarohana": string($r/AVAROHANA),
            "pakad": string($r/PAKAD),
            "notationSystem": string($c/INFO/NOTATION-SYSTEM),
            "pageNo": string($c/INFO/PAGE-NO),
            "year": string($c/INFO/YEAR),
            "content": array { $c/SHEET/LINES/LINE/ROW/COL/CONTENT/string() }
        }`;

    const raw = await runQuery(query, { fileName });
    const data = JSON.parse(raw || '{"found":0}');
    return data.found === 1 ? data : null;
}

async function getCompositionXml(fileName) {
    const query = `
        declare variable $fileName external := "";

        (db:get("Bhatkhande")[ends-with(base-uri(.), "/" || $fileName)])[1]`;

    const xml = await runQuery(query, { fileName });
    return (xml || "").trim() || null;
}

function csvCell(value) {
    const s = String(value ?? "");
    // Quote the cell if it contains a comma, quote, or newline
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

async function exportCompositionsCsv(filters) {
    const values = {
        raag: filters.raag || "",
        taal: filters.taal || "",
        vadi: filters.vadi || "",
        samvadi: filters.samvadi || "",
        thaat: filters.thaat || "",
        jaati: filters.jaati || "",
        searchText: (filters.searchText || "").trim(),
        onlyWithPakad: filters.onlyWithPakad ? "true" : "",
    };

    const query = `
        declare variable $raag external := "";
        declare variable $taal external := "";
        declare variable $vadi external := "";
        declare variable $samvadi external := "";
        declare variable $thaat external := "";
        declare variable $jaati external := "";
        declare variable $searchText external := "";
        declare variable $onlyWithPakad external := "";

        let $rows :=
            for $c in db:get("Bhatkhande")//COMPOSITION
            let $r := db:get("Bhatkhande")//RAAG[@id = $c/RAAG_REF]
            let $t := db:get("Bhatkhande")//TAAL[@id = $c/TAAL_REF]
            let $q := lower-case(normalize-space($searchText))
            where
                ($raag = "" or $r/RAAG_NAME = $raag)
                and ($taal = "" or $t/TAAL_NAME = $taal)
                and ($vadi = "" or $r/VADI = $vadi)
                and ($samvadi = "" or $r/SAMVADI = $samvadi)
                and ($thaat = "" or $r/THAAT = $thaat)
                and ($jaati = "" or $r/JAATI = $jaati)
                and ($onlyWithPakad != "true" or normalize-space(string($r/PAKAD)) != "")
                and ($q = "" or contains(lower-case(string($r/RAAG_NAME)), $q) or contains(lower-case(string($r/PAKAD)), $q) or contains(lower-case(normalize-space(string-join($c//CONTENT, " "))), $q))
            order by base-uri($c)
            return map {
                "fileName": tokenize(base-uri($c), '/')[last()],
                "raag": string($r/RAAG_NAME),
                "taal": string($t/TAAL_NAME),
                "vadi": string($r/VADI),
                "samvadi": string($r/SAMVADI),
                "thaat": string($r/THAAT),
                "jaati": string($r/JAATI),
                "year": string($c/INFO/YEAR)
            }
        return map { "results": array { $rows } }`;

    const raw = await runQuery(query, values);
    const data = JSON.parse(raw || '{"results":[]}');

    const header = ["#", "File Name", "Raag", "Taal", "Vadi", "Samvadi", "Thaat", "Jaati", "Year"];
    const lines = data.results.map((r, i) =>
        [i + 1, r.fileName, r.raag, r.taal, r.vadi, r.samvadi, r.thaat, r.jaati, r.year]
            .map(csvCell)
            .join(",")
    );

    // "\uFEFF" (BOM) makes Excel read the file as UTF-8
    return "\uFEFF" + [header.map(csvCell).join(","), ...lines].join("\r\n");
}

module.exports = { searchOptions, searchCompositions, getCompositionByFileName, getCompositionXml, exportCompositionsCsv };