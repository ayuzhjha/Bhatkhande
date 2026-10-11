const express = require("express");
const router = express.Router();

const { getOptions, getCompositions } = require("../controllers/search.controller");

router.get("/options", getOptions);
router.post("/compositions", getCompositions);

module.exports = router;