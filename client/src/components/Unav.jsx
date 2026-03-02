import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Unav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg nav-ucab py-2">
      <div className="container">
        <Link className="navbar-brand fw-bold text-dark" to="/user">Ucab App</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#unav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="unav">
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            <li><Link className="nav-link text-dark" to="/user">Home</Link></li>
            <li><Link className="nav-link text-dark" to="/user/cabs">Book Cab</Link></li>
            <li><Link className="nav-link text-dark" to="/user/my-bookings">My Booking</Link></li>
            {user && <li className="text-dark">({user.name})</li>}
            <li><button className="btn btn-sm btn-ucab" onClick={handleLogout}>Logout</button></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
