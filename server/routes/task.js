const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const jwt = require('jsonwebtoken');

// ADD TASK
router.post('/add', async (req, res) => {
    try {
        const { token, title, description, deadline, priority } = req.body;

        const decoded = jwt.verify(token, "secretkey");

        const task = new Task({
            userId: decoded.userId,
            title,
            description,
            deadline,
            priority
        });

        await task.save();

        res.status(201).json({
            message: "Task added successfully",
            task
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET TASKS FOR USER
router.post('/get', async (req, res) => {
    try {
        const { token } = req.body;

        const decoded = jwt.verify(token, "secretkey");

        const tasks = await Task.find({ userId: decoded.userId });

        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
router.post('/delete', async (req, res) => {
    try {
        const { token, taskId } = req.body;

        const decoded = jwt.verify(token, "secretkey");

        await Task.deleteOne({
            _id: taskId,
            userId: decoded.userId
        });

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
router.post('/update', async (req, res) => {
    try {
        const { token, taskId, title, description, deadline, priority, status } = req.body;

        const decoded = jwt.verify(token, "secretkey");

        const updatedTask = await Task.findOneAndUpdate(
            { _id: taskId, userId: decoded.userId },
            {
                title,
                description,
                deadline,
                priority,
                status
            },
            { new: true }
        );

        res.status(200).json({
            message: "Task updated successfully",
            updatedTask
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
router.post('/status', async (req, res) => {
    try {
        const { token, taskId, status } = req.body;

        const decoded = jwt.verify(token, "secretkey");

        const updatedTask = await Task.findOneAndUpdate(
            { _id: taskId, userId: decoded.userId },
            { status },
            { new: true }
        );

        res.status(200).json({
            message: "Status updated",
            updatedTask
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
module.exports = router;