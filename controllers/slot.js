const db = require("../config/db");

exports.getSlots = (req, res) => {
    const { doctor_id, date } = req.query;
    db.query(
        `SELECT * FROM appointment_slots WHERE doctor_id=? AND date=? AND is_available=1`,
        [doctor_id, date],
        (err, results) => {
            if(err) return res.status(500).json({error: err});
            res.json(results);
        }
    );
};
