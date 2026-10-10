const { searchOptions } = require("../services/searchComposition.service");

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

module.exports = {
    getOptions
};