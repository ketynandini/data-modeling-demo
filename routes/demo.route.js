const express = require("express");
const router = express.Router();
const User = require("../models/user.model");
const Task = require("../models/task.model");

// 4.1 - Create User
router.post("/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// 4.1 - Create Task
router.post("/tasks", async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// 4.2 - Fetch all Users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 4.2 & 4.3 - Fetch all Tasks + populate User
router.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().populate("userId", "name email");
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
