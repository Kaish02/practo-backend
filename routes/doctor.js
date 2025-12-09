const router = require("express").Router();
const ctrl = require("../controllers/doctor");

router.get("/", ctrl.getAllDoctors);
router.get("/:id", ctrl.getDoctorById);

module.exports = router;
