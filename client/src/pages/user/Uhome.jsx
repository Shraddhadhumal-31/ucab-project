import { Link } from 'react-router-dom';
import Unav from '../../components/Unav';

export default function Uhome() {
  return (
    <>
      <Unav />
      <div className="container py-5">
        <h2 className="mb-4">Welcome to Ucab</h2>
        <p className="text-muted mb-4">Book a cab, track your ride, and manage your bookings.</p>
        <div className="row g-3">
          <div className="col-md-4">
            <Link to="/user/cabs" className="card card-ucab p-4 text-decoration-none text-dark h-100">
              <span className="fs-2">🚗</span>
              <h5 className="mt-2">Book Cab</h5>
              <p className="text-muted small mb-0">Choose from available cabs and book a ride.</p>
            </Link>
          </div>
          <div className="col-md-4">
            <Link to="/user/my-bookings" className="card card-ucab p-4 text-decoration-none text-dark h-100">
              <span className="fs-2">📋</span>
              <h5 className="mt-2">My Bookings</h5>
              <p className="text-muted small mb-0">View and manage your ride history.</p>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
