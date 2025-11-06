const express = require("express");
const router = express.Router();
const ProductsController = require("../controller/Productscontroller");
const auth = require("../middlewares/auth");
const requireRole = require("../middlewares/requireRole");

router.get("/", ProductsController.list);
router.get("/:id", ProductsController.getOne);
router.post("/", auth, requireRole("admin"), ProductsController.create);
router.put("/:id", auth, requireRole("admin"), ProductsController.update);
router.delete("/:id", auth, requireRole("admin"), ProductsController.delete);

module.exports = router;
