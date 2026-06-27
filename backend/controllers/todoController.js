const { getTodos, saveTodos } = require("../models/todoModel");
const { v4: uuidv4 } = require("uuid");

// Get all todos
const getAllTodos = (req, res) => {
    res.json(getTodos());
};

// Get todo by ID
const getTodoById = (req, res) => {
    const todos = getTodos();

    const todo = todos.find(t => t.id === req.params.id);

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    res.json(todo);
};

// Create todo
const createTodo = (req, res) => {

    const todos = getTodos();

    const newTodo = {
        id: uuidv4(),
        title: req.body.title,
        description: req.body.description,
        completed: false
    };

    todos.push(newTodo);

    saveTodos(todos);

    res.status(201).json(newTodo);
};

// Update todo
const updateTodo = (req, res) => {

    const todos = getTodos();

    const index = todos.findIndex(t => t.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Todo not found" });
    }

    todos[index] = {
        ...todos[index],
        ...req.body
    };

    saveTodos(todos);

    res.json(todos[index]);
};

// Delete todo
const deleteTodo = (req, res) => {

    let todos = getTodos();

    todos = todos.filter(t => t.id !== req.params.id);

    saveTodos(todos);

    res.json({
        message: "Todo deleted"
    });

};

module.exports = {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo
};