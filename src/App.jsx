import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import TeacherLogin from './components/auth/TeacherLogin';
import StudentSignup from './components/auth/StudentSignup';
import TodoList from './components/todo/TodoList';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoginView, setIsLoginView] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (loading) {
    return <div className="loading-screen">로딩중...</div>;
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>✨ 할 일 관리 앱</h1>
        {user && (
          <div className="user-info">
            <span className="user-email">{user.email}</span>
            <button onClick={handleLogout} className="btn-logout">로그아웃</button>
          </div>
        )}
      </header>
      
      <main className="app-main">
        {user ? (
          <TodoList user={user} />
        ) : (
          <div className="auth-wrapper">
            <div className="auth-toggle">
              <button 
                className={isLoginView ? 'active' : ''} 
                onClick={() => setIsLoginView(true)}
              >
                교사 로그인
              </button>
              <button 
                className={!isLoginView ? 'active' : ''} 
                onClick={() => setIsLoginView(false)}
              >
                학생 회원가입
              </button>
            </div>
            <div className="auth-card">
              {isLoginView ? <TeacherLogin /> : <StudentSignup />}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
