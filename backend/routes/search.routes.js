const express = require("express");
const router = express.Router();

const { getOptions } = require("../controllers/search.controller");

router.get("/options", getOptions);

module.exports = router;