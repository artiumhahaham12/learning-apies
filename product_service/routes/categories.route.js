const express = require("express");
const router = express.Router();
const collectors = require("../controllers/categories.collectors");

//get all
router.get("/",collectors.getAllCategories)
//add
router.post("/",collectors.addCategories)

module.exports = router;