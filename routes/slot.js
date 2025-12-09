const router = require("express").Router();
const ctrl = require("../controllers/slot");

router.get("/", ctrl.getSlots);

module.exports = router;
