const express = require("express");
const router = express.Router();
const Student = require("../models/studentModel");

// ➕ Add Student
router.post("/add", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({ message: "Student added successfully!" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 📋 Get All Students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✏️ Update Student
router.put("/update/:id", async (req, res) => {
  try {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Student updated successfully!" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 🗑️ Delete Student
router.delete("/delete/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
