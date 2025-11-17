const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: String,
    rollNo: Number,
    english: Number,
    maths: Number,
    science: Number,
    total: Number,
    percentage: Number
});

module.exports = mongoose.model("Student", studentSchema);
