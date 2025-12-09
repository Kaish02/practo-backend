const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/doctors", require("./routes/doctor"));
app.use("/api/slots", require("./routes/slot"));
app.use("/api/appointments", require("./routes/appointment"));

module.exports = app;
