const express = require("express");
const router = express.Router();
;
const { getOptions, getCompositions, getComposition, downloadComposition, exportCompositions } = require("../controllers/search.controller");
router.post("/compositions/export", exportCompositions);
router.get("/compositions/:fileName/download", downloadComposition);
router.get("/compositions/:fileName", getComposition);
router.get("/options", getOptions);
router.post("/compositions", getCompositions);

module.exports = router;