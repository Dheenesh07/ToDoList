import React, { useState } from 'react'

const TodoItem = ({ todo, onToggleComplete, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    if (isEditing) {
      onEdit(todo.id, editText)
    }
    setIsEditing(!isEditing)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      setEditText(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggleComplete(todo.id)}
        className="todo-checkbox"
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={handleKeyDown}
          className="todo-edit-input"
          autoFocus
        />
      ) : (
        <span 
          className="todo-text"
          onDoubleClick={() => setIsEditing(true)}
        >
          {todo.text}
        </span>
      )}
      
      <div className="todo-actions">
        <button 
          onClick={handleEdit}
          className="todo-edit-btn"
          aria-label={isEditing ? "Save changes" : "Edit todo"}
        >
          {isEditing ? 'Save' : 'Edit'}
        </button>
        <button 
          onClick={() => onDelete(todo.id)}
          className="todo-delete-btn"
          aria-label="Delete todo"
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem