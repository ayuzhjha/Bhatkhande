const {getAllRaags} = require('../services/raag.service');

async function getRaags(req, res) {
    try {
        const raags = await getAllRaags();
        res.json(raags);
    } catch (error) {
        console.error("Error fetching raags:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

module.exports = {
    getRaags
};