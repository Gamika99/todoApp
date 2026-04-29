import React, { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import { getTodos, createTodo, updateTodo, toggleDone, deleteTodo } from './services/api';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await getTodos();
      setTodos(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (todoData) => {
    try {
      const response = await createTodo(todoData);
      setTodos([response.data, ...todos]);
    } catch (err) {
      setError('Failed to create task');
    }
  };

  const handleUpdate = async (id, data) => {
    try {
      const response = await updateTodo(id, data);
      setTodos(todos.map(todo => todo._id === id ? response.data : todo));
    } catch (err) {
      setError('Failed to update task');
    }
  };

  const handleToggle = async (id) => {
    try {
      const response = await toggleDone(id);
      setTodos(todos.map(todo => todo._id === id ? response.data : todo));
    } catch (err) {
      setError('Failed to update task status');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  if (loading && todos.length === 0) {
    return <div className="loading">Loading tasks...</div>;
  }

  return (
    <div className="app">
      <h1>TODO App</h1>
      {error && <div className="error">{error}</div>}
      <TodoForm onSubmit={handleCreate} />
      <TodoList
        todos={todos}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleUpdate}
      />
    </div>
  );
}

export default App;