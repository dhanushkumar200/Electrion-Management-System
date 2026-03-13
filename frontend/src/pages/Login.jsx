import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Lock, User } from 'lucide-react';
import axios from 'axios';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Hardcoded login for demo if backend isn't running
      if (username === 'shankar007' && password === '1234') {
        const fakeToken = 'sample-jwt-token-1234';
        login(fakeToken);
      } else {
         // Attempt to use backend
         const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
         if (res.data.success) {
           login(res.data.token);
         }
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message);
      } else {
        setError('Invalid username or password. Check credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box glass-panel animate-fade-in">
        <div className="login-header">
          <div className="logo-icon-large">E</div>
          <h2>Electrion Admin</h2>
          <p>Sign in to manage workers & expenses</p>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="form-group relative">
            <User className="input-icon" size={18} />
            <input 
              type="text" 
              className="form-control with-icon" 
              placeholder="Username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group relative">
            <Lock className="input-icon" size={18} />
            <input 
              type="password" 
              className="form-control with-icon" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Authenticating...' : 'Secure Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
