const express = require("express");
const router = express.Router();
const ProfileController = require("../controller/ProfileController");
const auth = require("../middlewares/auth");

// On protège les profils (auth simple)
router.get("/", auth, ProfileController.getAll);
router.get("/:id", auth, ProfileController.getOne);
router.post("/", auth, ProfileController.create);
router.put("/:id", auth, ProfileController.update);
router.delete("/:id", auth, ProfileController.delete);

module.exports = router;
