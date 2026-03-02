import cabImg from '../assets/UI.png';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">

      {/*  NAVBAR */}
      <nav className="navbar nav-ucab py-2 shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold fs-4 text-dark">
            🚖 Cab Booking App
          </span>


          <div className="dropdown">
            <button 
              className="btn btn-dark btn-sm px-3 dropdown-toggle" 
              data-bs-toggle="dropdown"
            >
              Login
            </button>

            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <Link className="dropdown-item" to="/login">
                  👤 User Login
                </Link>
              </li>
              <li>
                <Link className="dropdown-item" to="/admin/login">
                  🔐 Admin Login
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </nav>

     
      <main className="hero text-center py-5">
        <h1 className="display-4 fw-bold mb-3">
          Your Ride, Your Way 🚗
        </h1>

        <p className="lead text-muted mb-4">
          Reliable • Fast • Affordable rides anytime, anywhere
        </p>

        <Link to="/register" className="btn btn-dark btn-lg px-4 shadow">
          Explore Services
        </Link>

        {/* 🚗 IMAGE */}
        <div className="mt-5">
          <img 
            src={cabImg}
            alt="cab"
            style={{ width: "500px" }}
          />
        </div>
      </main>

      
      <div className="container py-5">
        <div className="row text-center g-4">

          <div className="col-md-4">
            <div className="card p-4 shadow-sm feature-card">
              <h5>⚡ Fast Booking</h5>
              <p>Book your cab instantly in seconds</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4 shadow-sm feature-card">
              <h5>💰 Affordable</h5>
              <p>Best prices with no hidden charges</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4 shadow-sm feature-card">
              <h5>🛡 Safe Rides</h5>
              <p>Verified drivers and secure travel</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}