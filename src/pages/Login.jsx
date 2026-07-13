import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      alert('Login Failed: ' + error.message);
    } else {
      login();
      navigate('/');
    }
  };

  return (
    <div
      style={{
        background: '#f4f4f9',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div className="auth-card" style={authCardStyle}>
        <h2 style={{ color: '#4b0082', marginBottom: '5px', fontWeight: 600 }}>Welcome Back</h2>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '25px' }}>Login to your FrameAura account</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={formGroupStyle}>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email" placeholder="email@example.com" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
          </div>
          <div className="form-group" style={formGroupStyle}>
            <label style={labelStyle}>Password</label>
            <input
              type="password" placeholder="Enter your password" required
              value={password} onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />
          </div>
          <button type="submit" style={authBtnStyle}>LOGIN</button>
        </form>
        <div style={{ marginTop: '20px', fontSize: '14px', color: '#555' }}>
          Don't have an account? <Link to="/signup" style={{ color: '#4b0082', textDecoration: 'none', fontWeight: 600 }}>Create one</Link>
        </div>
      </div>
    </div>
  );
}

const authCardStyle = {
  background: 'white',
  padding: '40px',
  borderRadius: '15px',
  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
  width: '100%',
  maxWidth: '400px',
  textAlign: 'center',
};

const formGroupStyle = { textAlign: 'left', marginBottom: '15px' };
const labelStyle = { display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '5px', color: '#333' };
const inputStyle = {
  width: '100%',
  padding: '12px',
  border: '1px solid #ddd',
  borderRadius: '8px',
  outline: 'none',
  boxSizing: 'border-box',
};
const authBtnStyle = {
  width: '100%',
  padding: '14px',
  background: '#4b0082',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '16px',
  fontWeight: 600,
  cursor: 'pointer',
  marginTop: '10px',
};
