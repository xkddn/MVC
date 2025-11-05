const express = require("express");
const router = express.Router();
const ProfileController = require("../controller/Profilecontroller");

router.get("/", ProfileController.getByUserId);
router.post("/", ProfileController.create);
router.put("/:userId", ProfileController.update);

module.exports = router;
