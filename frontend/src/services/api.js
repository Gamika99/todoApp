import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
});

export const getTodos = () => api.get('/todos');
export const createTodo = (data) => api.post('/todos', data);
export const updateTodo = (id, data) => api.put(`/todos/${id}`, data);
export const toggleDone = (id) => api.patch(`/todos/${id}/done`);
export const deleteTodo = (id) => api.delete(`/todos/${id}`);

export default api;