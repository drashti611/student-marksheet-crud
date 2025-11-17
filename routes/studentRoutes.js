const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// Home - Show all
router.get("/", async (req, res) => {
    const students = await Student.find();
    res.render("index", { students });
});

// Add form
router.get("/add", (req, res) => {
    res.render("add");
});

// Save new student
router.post("/add", async (req, res) => {
    const { name, rollNo, english, maths, science } = req.body;
    const total = parseInt(english) + parseInt(maths) + parseInt(science);
    const percentage = total / 3;

    await Student.create({
        name,
        rollNo,
        english,
        maths,
        science,
        total,
        percentage
    });

    res.redirect("/");
});

// Edit form
router.get("/edit/:id", async (req, res) => {
    const student = await Student.findById(req.params.id);
    res.render("edit", { student });
});

// Update student
router.put("/edit/:id", async (req, res) => {
    const { name, rollNo, english, maths, science } = req.body;
    const total = parseInt(english) + parseInt(maths) + parseInt(science);
    const percentage = total / 3;

    await Student.findByIdAndUpdate(req.params.id, {
        name,
        rollNo,
        english,
        maths,
        science,
        total,
        percentage
    });

    res.redirect("/");
});

// Delete student
router.delete("/delete/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

module.exports = router;
