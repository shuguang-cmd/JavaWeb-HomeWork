const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Simple in-memory storage for tasks
let tasks = [
    { id: 1, text: '学习 HTML/CSS/JS', completed: false },
    { id: 2, text: '学习 Node.js Express', completed: false }
];

// GET: Retrieve all tasks
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// POST: Add a new task
app.post('/api/tasks', (req, res) => {
    const newTask = {
        id: Date.now(),
        text: req.body.text,
        completed: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT: Update a task's status
app.put('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        res.json(task);
    } else {
        res.status(404).send('Task not found');
    }
});

// DELETE: Remove a task
app.delete('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(t => t.id !== id);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
