import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function Alogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const { loginAdmin, setAdminToken } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const { data } = await API.post('/admin/login', { email, password });
      if (data.success) {
        setAdminToken(data.token);
        loginAdmin(data);
        navigate('/admin');
      } else setErr(data.message || 'Login failed');
    } catch (e) {
      setErr(e.response?.data?.message || 'Invalid credentials');
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ background: 'linear-gradient(to right, #f8f5ec, #fff3cd)' }}
    >

      <div className="card shadow-lg border-0 p-4" style={{ width: '100%', maxWidth: 400, borderRadius: '15px' }}>

        {/* 🔥 Title */}
        <div className="text-center mb-3">
          <h3 className="fw-bold">🔐 Admin Login</h3>
          <p className="text-muted small">Manage your cab system</p>
        </div>

        {/* ❌ Error */}
        {err && <div className="alert alert-danger py-2">{err}</div>}

        {/* 📝 Form */}
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label small fw-bold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter admin email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label small fw-bold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {/* 🚀 Button */}
          <button type="submit" className="btn btn-warning w-100 fw-bold shadow-sm">
            Login
          </button>
        </form>

        {/* 🔗 Back */}
        <Link to="/" className="text-center mt-3 text-decoration-none text-dark small">
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}