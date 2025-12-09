const router = require("express").Router();
const ctrl = require("../controllers/appointment");

router.post("/", ctrl.bookAppointment);

module.exports = router;
