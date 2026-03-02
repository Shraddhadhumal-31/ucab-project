import { useState, useEffect } from 'react';
import API from '../../api/axios';
import Unav from '../../components/Unav';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    API.get('/bookings/my').then(({ data }) => setBookings(data.bookings || [])).catch(() => setBookings([]));
  }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await API.delete(`/bookings/${id}`);
      setBookings(prev => prev.filter(b => b._id !== id));
    } catch (e) {
      alert(e.response?.data?.message || 'Failed to cancel');
    }
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'numeric', year: 'numeric' }) : '-';
  const formatDateTime = (d) => d ? new Date(d).toLocaleString('en-IN') : '-';

  return (
    <>
      <Unav />
      <div className="container py-4">
        <h3 className="text-center mb-4">My Bookings</h3>
        {bookings.length === 0 && <p className="text-center text-muted">No bookings yet.</p>}
        {bookings.map((b) => (
          <div key={b._id} className="card card-ucab p-4 mb-4">
            <div className="row g-2 small">
              <div className="col-6 col-md"><strong>Date</strong><br />{formatDate(b.createdAt)}</div>
              <div className="col-6 col-md"><strong>Trip</strong><br />{b.pickupCity} → {b.dropCity}</div>
              <div className="col-6 col-md"><strong>Pickup</strong><br />{b.pickupTime}, {formatDate(b.pickupDate)}</div>
              <div className="col-6 col-md"><strong>Drop</strong><br />{b.dropTime}, {formatDate(b.dropDate)}</div>
              <div className="col-6 col-md"><strong>Driver</strong><br />{b.car?.driverName}</div>
              <div className="col-6 col-md"><strong>Car</strong><br />{b.car?.carModel}</div>
              <div className="col-6 col-md"><strong>Car Type</strong><br />{b.car?.carType}</div>
              <div className="col-6 col-md"><strong>Car No</strong><br />{b.car?.carNo}</div>
              <div className="col-6 col-md"><strong>Amount Paid</strong><br />₹{b.totalAmount}</div>
              <div className="col-6 col-md"><strong>Status</strong><br /><span className={b.status === 'On the Way' ? 'text-warning fw-bold' : ''}>{b.status}</span></div>
            </div>
            {b.status !== 'Cancelled' && b.status !== 'Completed' && (
              <button type="button" className="btn btn-outline-danger btn-sm mt-2" onClick={() => cancelBooking(b._id)}>Cancel</button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
