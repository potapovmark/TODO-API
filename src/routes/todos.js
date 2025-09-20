const express = require('express');
const router = express.Router();
const { todos, nextId } = require('../data/todos');
const { validateTodo } = require('../middleware/validation');

router.get('/', (req, res) => {
  let filteredTodos = [...todos];

  if (req.query.completed !== undefined) {
    const isCompleted = req.query.completed === 'true';
    filteredTodos = filteredTodos.filter(todo => todo.completed === isCompleted);
  }

  if (req.query.sort) {
    const sortBy = req.query.sort;
    if (sortBy === 'createdAt') {
      filteredTodos.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortBy === 'dueDate') {
      filteredTodos.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    }
  }

  res.json({
    todos: filteredTodos,
    total: todos.length,
    filtered: filteredTodos.length
  });
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'Invalid ID format',
      details: ['ID must be a valid number']
    });
  }

  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({
      error: 'Todo not found',
      details: [`Todo with ID ${id} does not exist`]
    });
  }

  res.json(todo);
});

router.post('/', validateTodo, (req, res) => {
  const { title, description, priority, dueDate } = req.body;

  const newTodo = {
    id: nextId(),
    title,
    description: description || '',
    completed: false,
    priority: priority || 'medium',
    dueDate: dueDate || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
});

router.put('/:id', validateTodo, (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'Invalid ID format',
      details: ['ID must be a valid number']
    });
  }

  const todoIndex = todos.findIndex(t => t.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({
      error: 'Todo not found',
      details: [`Todo with ID ${id} does not exist`]
    });
  }

  const existingTodo = todos[todoIndex];
  const { title, description, completed, priority, dueDate } = req.body;

  const updatedTodo = {
    ...existingTodo,
    ...(title !== undefined && { title }),
    ...(description !== undefined && { description }),
    ...(completed !== undefined && { completed }),
    ...(priority !== undefined && { priority }),
    ...(dueDate !== undefined && { dueDate }),
    updatedAt: new Date().toISOString()
  };

  todos[todoIndex] = updatedTodo;

  res.json(updatedTodo);
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'Invalid ID format',
      details: ['ID must be a valid number']
    });
  }

  const todoIndex = todos.findIndex(t => t.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({
      error: 'Todo not found',
      details: [`Todo with ID ${id} does not exist`]
    });
  }

  todos.splice(todoIndex, 1);

  res.status(204).send();
});

module.exports = router;
