import React, { useState } from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempText, setTempText] = useState(todo.text);

  const handleSave = () => {
    onUpdate(todo.id, tempText);
    setIsEditing(false);
  };

  return (
    <li style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px', backgroundColor: 'white', marginBottom: '8px', borderRadius: '6px', border: '1px solid #eee' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
        <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
        
        {isEditing ? (
          <input 
            style={{ flex: 1 }}
            value={tempText} 
            onChange={(e) => setTempText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            autoFocus
          />
        ) : (
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#aaa' : '#000' }}>
            {todo.text}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', gap: '5px', marginLeft: '10px' }}>
        <button onClick={() => setIsEditing(!isEditing)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
          {isEditing ? '✅' : '✏️'}
        </button>
        <button onClick={() => onDelete(todo.id)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>🗑️</button>
      </div>
    </li>
  );
};
export default TodoItem;