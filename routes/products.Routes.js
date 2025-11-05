const express = require("express");
const router = express.Router();
const ProductsController = require("../controller/Productscontroller");
router.get("/", ProductsController.getAll);
router.post("/", ProductsController.create);

module.exports = router;
