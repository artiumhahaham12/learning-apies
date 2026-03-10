const express = require("express");
const router = express.Router();
const collectors = require("../controllers/product.collectors");

//get all
router.get("/", collectors.getAllProducts);
//get by id
router.get("/:id", collectors.getByIdProduct);
//add product
router.post("/", collectors.addProduct);
//update
router.put("/:id", collectors.updateProduct);
//delete
router.delete("/:id", collectors.deleteProduct);

module.exports = router;
