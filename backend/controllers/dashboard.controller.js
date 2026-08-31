const { getDashboardStats } = require("../services/dashboard.service");

async function getStats(req, res) {
    try {
        const stats = await getDashboardStats();

        res.json(stats);
    } catch (error) {
        console.error("Dashboard Error:", error);

        res.status(500).json({
            error: "Failed to fetch dashboard statistics"
        });
    }
}

module.exports = {
    getStats
};