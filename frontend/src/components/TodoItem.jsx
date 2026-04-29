import React, { useState } from 'react';
import EditModal from './EditModal';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [showEditModal, setShowEditModal] = useState(false);

  return (
    <>
      <div className={`todo-item ${todo.done ? 'completed' : ''}`}>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo._id)}
        />
        <div className="todo-content">
          <h3>{todo.title}</h3>
          {todo.description && <p>{todo.description}</p>}
        </div>
        <div className="todo-actions">
          <button onClick={() => setShowEditModal(true)}>Edit</button>
          <button onClick={() => onDelete(todo._id)} className="delete">
            Delete
          </button>
        </div>
      </div>
      
      {showEditModal && (
        <EditModal
          todo={todo}
          onSave={(id, data) => {
            onEdit(id, data);
            setShowEditModal(false);
          }}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </>
  );
}

export default TodoItem;