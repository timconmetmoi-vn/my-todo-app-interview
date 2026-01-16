import React from 'react';

const TodoFilter = ({ currentFilter, setFilter }) => {
  return (
    <div style={{ display: 'flex', gap: '5px', marginBottom: '15px' }}>
      {['all', 'active', 'completed'].map(f => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          style={{
            flex: 1, padding: '5px', cursor: 'pointer',
            backgroundColor: currentFilter === f ? '#333' : '#eee',
            color: currentFilter === f ? 'white' : 'black',
            border: 'none', borderRadius: '4px', textTransform: 'capitalize'
          }}
        >
          {f}
        </button>
      ))}
    </div>
  );
};
export default TodoFilter;