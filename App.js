import React, { useState, useEffect } from 'react';
import { getBoards, createBoard, getTodos, createTodo } from './api';
import './App.css';

function App() {
  const [email, setEmail] = useState(localStorage.getItem('userEmail') || '');
  const [boards, setBoards] = useState([]);
  const [activeBoard, setActiveBoard] = useState(null);
  const [todos, setTodos] = useState([]);
  const [newText, setNewText] = useState('');

  useEffect(() => {
    if (email) {
      localStorage.setItem('userEmail', email);
      loadBoards();
    }
  }, [email]);

  const loadBoards = async () => {
    const res = await getBoards(email);
    setBoards(res.data);
  };

  const selectBoard = async (board) => {
    setActiveBoard(board);
    const res = await getTodos(board._id);
    setTodos(res.data);
  };

  const handleAddTodo = async () => {
    if (!newText || !activeBoard) return;
    await createTodo(newText, activeBoard._id, email);
    setNewText('');
    selectBoard(activeBoard); // Refresh tasks
  };

  if (!email) {
    return (
      <div className="login-box">
        <input placeholder="Enter Email" onKeyDown={(e) => e.key === 'Enter' && setEmail(e.target.value)} />
      </div>
    );
  }

  return (
    <div className="app">
      <div className="sidebar">
        <button onClick={() => {const t = prompt('Board Name'); if(t) createBoard(t, email).then(loadBoards)}}>+ New Board</button>
        {boards.map(b => <div key={b._id} onClick={() => selectBoard(b)} className="board-link">{b.title}</div>)}
      </div>
      <div className="main">
        {activeBoard ? (
          <>
            <h2>{activeBoard.title}</h2>
            <input value={newText} onChange={(e) => setNewText(e.target.value)} placeholder="Add a task..." />
            <button onClick={handleAddTodo}>Add Task</button>
            <ul>{todos.map(t => <li key={t._id}>{t.text}</li>)}</ul>
          </>
        ) : <p>Select a board to start</p>}
      </div>
    </div>
  );
}

export default App;