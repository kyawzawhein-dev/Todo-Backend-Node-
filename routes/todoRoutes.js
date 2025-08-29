const express = require("express");
const router = express.Router();
const ToDo = require("../models/Todo");

// Get all todos
router.get("/", async (req, res) => {
    const todos = await ToDo.find();
    res.json(todos);
});

// Add new todo
router.post("/", async (req, res) => {
    const todo = new ToDo(req.body);
    await todo.save();
    res.json(todo);
});

// Update todo
router.put("/:id", async (req, res) => {
    const updated = await ToDo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

// Delete todo
router.delete("/:id", async (req, res) => {
    await ToDo.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
});

module.exports = router;
