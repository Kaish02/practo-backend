const db = require("../config/db");

exports.getAllDoctors = (req, res) => {
    db.query(`SELECT * FROM doctors`, (err, results) => {
        if(err) return res.status(500).json({error: err});
        res.json(results);
    });
};

exports.getDoctorById = (req, res) => {
    const id = req.params.id;
    db.query(`SELECT * FROM doctors WHERE id=?`, [id], (err, result) => {
        if(err) return res.status(500).json({error: err});
        res.json(result[0]);
    });
};
