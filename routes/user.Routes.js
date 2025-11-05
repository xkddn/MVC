const router = require("express").Router();
const ctrl = require("../controller/Usercontroller.js");
router.get("/", ctrl.getUsers);
router.post("/", ctrl.createUsers);
module.exports = router;
