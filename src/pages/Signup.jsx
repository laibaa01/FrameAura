import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient.js';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          full_name: form.name,
          phone: form.phone,
        },
      },
    });

    if (error) {
      alert('Error: ' + error.message);
    } else {
      alert('Account created successfully!');
      navigate('/login');
    }
  };

  return (
    <div
      style={{
        background: '#f8f9fa',
        fontFamily: "'Poppins', sans-serif",
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
      }}
    >
      <div className="auth-card" style={authCardStyle}>
        <h2 style={{ color: '#4b0082', marginBottom: '25px' }}>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={formGroupStyle}>
            <label style={labelStyle}>Full Name</label>
            <input type="text" name="name" placeholder="Your name" required value={form.name} onChange={handleChange} style={inputStyle} />
          </div>
          <div className="form-group" style={formGroupStyle}>
            <label style={labelStyle}>Email Address</label>
            <input type="email" name="email" placeholder="email@example.com" required value={form.email} onChange={handleChange} style={inputStyle} />
          </div>
          <div className="form-group" style={formGroupStyle}>
            <label style={labelStyle}>WhatsApp / Phone</label>
            <input type="tel" name="phone" placeholder="+92 300 1234567" required value={form.phone} onChange={handleChange} style={inputStyle} />
          </div>
          <div className="form-group" style={formGroupStyle}>
            <label style={labelStyle}>Password</label>
            <input type="password" name="password" placeholder="Min. 6 characters" required value={form.password} onChange={handleChange} style={inputStyle} />
          </div>
          <button type="submit" style={authBtnStyle}>SIGN UP</button>
        </form>
        <div style={{ marginTop: '20px', fontSize: '14px' }}>
          Already have an account? <Link to="/login" style={{ color: '#4b0082', textDecoration: 'none', fontWeight: 600 }}>Login</Link>
        </div>
      </div>
    </div>
  );
}

const authCardStyle = {
  background: 'white',
  padding: '40px',
  borderRadius: '15px',
  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  width: '100%',
  maxWidth: '420px',
  textAlign: 'center',
};
const formGroupStyle = { textAlign: 'left', marginBottom: '15px' };
const labelStyle = { display: 'block', fontSize: '14px', marginBottom: '5px', color: '#555' };
const inputStyle = {
  width: '100%',
  padding: '12px',
  border: '1px solid #ddd',
  borderRadius: '8px',
  boxSizing: 'border-box',
};
const authBtnStyle = {
  width: '100%',
  padding: '13px',
  background: '#4b0082',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '16px',
  fontWeight: 600,
  cursor: 'pointer',
  marginTop: '10px',
};
