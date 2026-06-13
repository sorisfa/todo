import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase';

export default function StudentSignup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <h2>👩‍🎓 학생 회원가입</h2>
      <p className="subtitle">새로운 계정을 만들어보세요.</p>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSignup} className="auth-form">
        <div className="input-group">
          <label>이메일</label>
          <input type="email" placeholder="student@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div className="input-group">
          <label>비밀번호</label>
          <input type="password" placeholder="6자리 이상 비밀번호" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />
        </div>
        <button type="submit" className="btn-secondary">회원가입</button>
      </form>
    </div>
  );
}
