import React, { useState } from 'react';

const TodoInput = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <input 
        style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #ddd' }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Mày định làm gì..."
      />
      <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Add</button>
    </form>
  );
};
export default TodoInput;