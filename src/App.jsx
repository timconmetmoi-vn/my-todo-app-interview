import React, { useState, useEffect } from 'react';
import TodoInput from './components/TodoInput';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';

function App() {
  // 1. Khởi tạo state từ LocalStorage (Lazy initial state)
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('pro_todo_list');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('all');

  // 2. Tự động lưu dữ liệu
  useEffect(() => {
    localStorage.setItem('pro_todo_list', JSON.stringify(todos));
  }, [todos]);

  // --- Các hàm logic (CRUD) ---
  const addTodo = (text) => {
    setTodos([{ id: Date.now(), text, completed: false }, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id) => {
    if (window.confirm('Chắc chắn xóa không mày?')) {
      setTodos(todos.filter(t => t.id !== id));
    }
  };

  const updateTodo = (id, newText) => {
    setTodos(todos.map(t => t.id === id ? { ...t, text: newText } : t));
  };

  // 3. Derived State: Lọc dữ liệu chuẩn interview
  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div style={styles.app}>
      <h1 style={{ textAlign: 'center' }}>🚀 Pro Todo List</h1>
      <TodoInput onAdd={addTodo} />
      <TodoFilter currentFilter={filter} setFilter={setFilter} />
      <TodoList 
        todos={filteredTodos} 
        onToggle={toggleTodo} 
        onDelete={deleteTodo} 
        onUpdate={updateTodo}
      />
    </div>
  );
}

const styles = {
  app: { maxWidth: '450px', margin: '100px 100px 100px 400px', padding: '40px', backgroundColor: '#e48787', borderRadius: '12px', boxShadow: '0 10px 30px rgba(139, 45, 228, 0.1)', fontFamily: 'Arial' }
};

export default App;