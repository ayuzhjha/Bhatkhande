const express = require("express");
const router = express.Router();

const { getStats } = require("../controllers/raag.controller");

router.get("/getRaags", getRaags);

module.exports = router;