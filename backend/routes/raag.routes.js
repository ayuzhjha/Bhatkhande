const express = require("express");

const router = express.Router();

const { getRaags } = require("../controllers/raag.controller");

router.get("/", getRaags);

module.exports = router;