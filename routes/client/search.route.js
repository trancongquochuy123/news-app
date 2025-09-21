const express = require("express");
const router = express.Router();
const { searchNews } = require("../../controllers/client/search.controller");

router.get("/", searchNews);

module.exports = router;