const db = require("../config/db");

exports.generateSlots = (doctor_id, date) => {
    const addSlots = (start, end, type) => {
        let current = new Date(`${date} ${start}`);
        let stop = new Date(`${date} ${end}`);

        while(current < stop) {
            let st = current.toTimeString().slice(0,8);
            let et = new Date(current.getTime() + 15*60000)
                        .toTimeString().slice(0,8);

            db.query(
                `INSERT INTO appointment_slots (doctor_id, date, start_time, end_time, slot_type, is_available)
                 VALUES (?, ?, ?, ?, ?, 1)`,
                [doctor_id, date, st, et, type]
            );

            current = new Date(current.getTime() + 15*60000);
        }
    };

    addSlots("11:30:00","12:00:00","Morning");
    addSlots("12:00:00","15:30:00","Afternoon");
    addSlots("18:30:00","19:30:00","Evening");

    console.log("Slots generated for doctor", doctor_id, "on", date);
};
