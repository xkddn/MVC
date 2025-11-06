const express = require("express");
const router = express.Router();
const UserController = require("../controller/UserController");
const auth = require("../middlewares/auth");
const requireRole = require("../middlewares/requireRole");

router.get("/", auth, requireRole("admin"), UserController.getAll);
router.get("/:id", auth, requireRole("admin"), UserController.getOne);
router.put("/:id", auth, requireRole("admin"), UserController.update);
router.delete("/:id", auth, requireRole("admin"), UserController.delete);

module.exports = router;
