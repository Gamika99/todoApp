const express = require('express');
const router = express.Router();
const {
    getTodos,
    createTodo,
    updateTodo,
    toggleDone,
    deleteTodo
} = require('../controllers/todoController');

router.route('/')
    .get(getTodos)
    .post(createTodo);

router.route('/:id')
    .put(updateTodo)
    .delete(deleteTodo);

router.patch('/:id/done', toggleDone);

module.exports = router;