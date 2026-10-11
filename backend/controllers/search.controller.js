const { searchOptions, searchCompositions } = require("../services/searchComposition.service");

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

        res.json({ results });
    } catch (error) {
        console.error("Search Error:", error);

        res.status(500).json({
            error: "Failed to fetch compositions"
        });
    }
}

module.exports = {
    getOptions,
    getCompositions
};