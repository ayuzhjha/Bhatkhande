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

    //searchResults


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

module.exports = { searchOptions };