import { useState, useEffect } from 'react';
import API from '../../api/axios';
import Anav from '../../components/Anav';

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    API.get('/admin/bookings').then(({ data }) => setBookings(data.bookings || [])).catch(() => setBookings([]));
  }, []);

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-IN') : '-';

  return (
    <>
      <Anav />
      <div className="container py-4">
        <h3 className="text-center mb-4">Bookings</h3>
        <div className="table-responsive">
          <table className="table table-bordered bg-white rounded">
            <thead className="table-warning">
              <tr>
                <th>User</th>
                <th>Trip</th>
                <th>Car</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>{b.user?.name}<br /><small className="text-muted">{b.user?.email}</small></td>
                  <td>{b.pickupCity} → {b.dropCity}</td>
                  <td>{b.car?.carModel} ({b.car?.carType})</td>
                  <td>₹{b.totalAmount}</td>
                  <td>{b.status}</td>
                  <td>{formatDate(b.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
