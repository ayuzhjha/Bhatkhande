const { searchOptions, searchCompositions, getCompositionByFileName, getCompositionXml, exportCompositionsCsv } = require("../services/searchComposition.service");

async function exportCompositions(req, res) {
    try {
        const csv = await exportCompositionsCsv(req.body || {});

        res.setHeader("Content-Type", "text/csv; charset=utf-8");
        res.setHeader("Content-Disposition", 'attachment; filename="compositions.csv"');
        res.send(csv);
    } catch (error) {
        console.error("Export Error:", error);
        res.status(500).json({ error: "Failed to export compositions" });
    }
}

async function downloadComposition(req, res) {
    try {
        const xml = await getCompositionXml(req.params.fileName);

        if (!xml) {
            return res.status(404).json({ error: "Composition not found" });
        }

        res.attachment(req.params.fileName); // sets Content-Disposition: attachment
        res.type("application/xml");
        res.send(xml);
    } catch (error) {
        console.error("Download Error:", error);
        res.status(500).json({ error: "Failed to download composition" });
    }
}

async function getComposition(req, res) {
    try {
        const composition = await getCompositionByFileName(req.params.fileName);

        if (!composition) {
            return res.status(404).json({ error: "Composition not found" });
        }

        res.json(composition);
    } catch (error) {
        console.error("Composition Error:", error);
        res.status(500).json({ error: "Failed to fetch composition" });
    }
}

async function getOptions(req, res) {
    try {
        const stats = await searchOptions();

        res.json(stats);
    } catch (error) {
        console.error("Search Error:", error);

        res.status(500).json({
            error: "Failed to fetch search options"
        });
    }
}

async function getCompositions(req, res) {
    try {
        const results = await searchCompositions(req.body);

        res.json(results);
    } catch (error) {
        console.error("Search Error:", error);

        res.status(500).json({
            error: "Failed to fetch compositions"
        });
    }
}

module.exports = { getOptions, getCompositions, getComposition, downloadComposition, exportCompositions };