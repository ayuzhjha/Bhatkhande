const { getDatasetStatistics } = require("../services/statistics.service");

async function getStatistics(req, res) {
    try {
        const stats = await getDatasetStatistics();

        res.json(stats);
    } catch (error) {
        console.error("Statistics Error:", error);

        res.status(500).json({
            error: "Failed to fetch dataset statistics"
        });
    }
}

module.exports = {
    getStatistics
};
