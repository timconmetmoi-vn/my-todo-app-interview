import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, onUpdate }) => {
  if (todos.length === 0) return <p style={{ textAlign: 'center', color: '#888' }}>Trống trơn...</p>;

  return (
    <ul style={{ padding: 0, listStyle: 'none' }}>
      {todos.map(todo => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          onToggle={onToggle} 
          onDelete={onDelete} 
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
};
export default TodoList;