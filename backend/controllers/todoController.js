const Todo = require('../models/Todo');

// @desc    Get all todos
// @route   GET /api/todos
const getTodos = async(req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a todo
// @route   POST /api/todos
const createTodo = async(req, res) => {
    try {
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const todo = await Todo.create({ title, description });
        res.status(201).json(todo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a todo
// @route   PUT /api/todos/:id
const updateTodo = async(req, res) => {
    try {
        const { title, description } = req.body;
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        todo.title = title || todo.title;
        todo.description = description !== undefined ? description : todo.description;

        const updatedTodo = await todo.save();
        res.json(updatedTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Toggle done status
// @route   PATCH /api/todos/:id/done
const toggleDone = async(req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        todo.done = !todo.done;
        const updatedTodo = await todo.save();
        res.json(updatedTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a todo
// @route   DELETE /api/todos/:id
const deleteTodo = async(req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        await todo.deleteOne();
        res.json({ message: 'Todo deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getTodos,
    createTodo,
    updateTodo,
    toggleDone,
    deleteTodo
};