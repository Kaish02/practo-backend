const db = require("../config/db");

exports.bookAppointment = (req, res) => {
    const { doctor_id, user_id, slot_id, hospital_id } = req.body;

    db.query(`UPDATE appointment_slots SET is_available=0 WHERE id=?`, [slot_id]);

    db.query(
        `INSERT INTO appointments (doctor_id, user_id, slot_id, hospital_id)
         VALUES (?, ?, ?, ?)`,
        [doctor_id, user_id, slot_id, hospital_id],
        (err, result) => {
            if(err) return res.status(500).json({error: err});
            res.json({success: true, appointment_id: result.insertId});
        }
    );
};
