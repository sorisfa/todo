import React, { useState, useEffect } from 'react';
import { collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';

export default function TodoList({ user }) {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'todos'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const todosData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })).filter(todo => todo.uid === user.uid);
      setTodos(todosData);
    });

    return () => unsubscribe();
  }, [user]);

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      await addDoc(collection(db, 'todos'), {
        text: newTodo,
        completed: false,
        uid: user.uid,
        createdAt: serverTimestamp()
      });
      setNewTodo('');
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("할 일을 추가하는데 실패했습니다. 권한을 확인해주세요.");
    }
  };

  const toggleComplete = async (todo) => {
    try {
      const todoRef = doc(db, 'todos', todo.id);
      await updateDoc(todoRef, {
        completed: !todo.completed
      });
    } catch (error) {
      console.error("Error updating document: ", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'todos', id));
    } catch (error) {
      console.error("Error deleting document: ", error);
    }
  };

  return (
    <div className="todo-container">
      <form onSubmit={handleAddTodo} className="todo-form">
        <input 
          type="text" 
          placeholder="새로운 할 일을 입력하세요..." 
          value={newTodo} 
          onChange={(e) => setNewTodo(e.target.value)} 
        />
        <button type="submit" className="btn-add">추가</button>
      </form>

      <ul className="todo-list">
        {todos.length === 0 ? (
          <li className="empty-state">등록된 할 일이 없습니다.</li>
        ) : (
          todos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-content" onClick={() => toggleComplete(todo)}>
                <input 
                  type="checkbox" 
                  checked={todo.completed} 
                  readOnly 
                />
                <span className="todo-text">{todo.text}</span>
              </div>
              <button onClick={() => handleDelete(todo.id)} className="btn-delete">삭제</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
