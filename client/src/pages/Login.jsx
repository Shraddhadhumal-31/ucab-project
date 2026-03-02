import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const { loginUser, setUserToken } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const { data } = await API.post('/users/login', { email, password });
      if (data.success) {
        setUserToken(data.token);
        loginUser(data);
        navigate('/user');
      } else setErr(data.message || 'Login failed');
    } catch (e) {
      setErr(e.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center py-4" style={{ background: 'var(--ucab-cream)' }}>
      <nav className="navbar nav-ucab fixed-top">
        <div className="container">
          <Link to="/" className="navbar-brand fw-bold text-black">Cab Booking App</Link>
          <Link to="/login" className="btn btn-ucab btn-sm text-white">Login</Link>
        </div>
      </nav>
      <div className="card card-ucab p-4 shadow-sm" style={{ width: '100%', maxWidth: 400, marginTop: 60 }}>
        <h4 className="text-center mb-4">Login</h4>
        {err && <div className="alert alert-danger py-2">{err}</div>}
        <form onSubmit={handleSubmit}>
          <input type="email" className="form-control mb-3" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" className="form-control mb-3" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit" className="btn btn-ucab w-100 mb-2">Login</button>
        </form>
        <p className="text-center text-muted small mb-0">Already have an account?</p>
        <Link to="/register" className="btn btn-warning w-100">Register</Link>
      </div>
    </div>
  );
}
