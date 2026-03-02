import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Anav() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <nav className="navbar navbar-expand-lg nav-ucab py-2">
      <div className="container">
        <Link className="navbar-brand fw-bold text-dark" to="/admin">UCab App</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#anav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="anav">
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            <li><Link className="nav-link text-dark" to="/admin">Home</Link></li>
            <li><Link className="nav-link text-dark" to="/admin/users">Users</Link></li>
            <li><Link className="nav-link text-dark" to="/admin/cabs">Cabs</Link></li>
            <li><Link className="nav-link text-dark" to="/admin/add-cab">AddCab</Link></li>
            <li><Link className="nav-link text-dark" to="/admin/bookings">Bookings</Link></li>
            <li><button className="btn btn-primary btn-sm" onClick={handleLogout}>(Logout)</button></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
