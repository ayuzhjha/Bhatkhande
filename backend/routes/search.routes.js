const express = require("express");
const router = express.Router();
;
const { getOptions, getCompositions, getComposition, downloadComposition } = require("../controllers/search.controller");
router.get("/compositions/:fileName/download", downloadComposition);
router.get("/compositions/:fileName", getComposition);
router.get("/options", getOptions);
router.post("/compositions", getCompositions);

module.exports = router;