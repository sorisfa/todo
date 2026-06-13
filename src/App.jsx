import React from 'react';
import TeacherLogin from './components/auth/TeacherLogin';
import StudentSignup from './components/auth/StudentSignup';
import TodoList from './components/todo/TodoList';

function App() {
  return (
    <div>
      <h1>할 일 관리 앱 (Firebase)</h1>
      <TeacherLogin />
      <StudentSignup />
      <TodoList />
    </div>
  );
}

export default App;
