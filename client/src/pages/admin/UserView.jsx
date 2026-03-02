import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../../api/axios';
import Anav from '../../components/Anav';

export default function UserView() {
  const { id } = useParams(); // 👈 get user id from URL
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    API.get('/admin/bookings')
      .then((res) => {
        console.log(res.data.bookings); // 👈 DEBUG

        // ✅ FILTER BOOKINGS FOR THIS USER
        const userBookings = res.data.bookings.filter(
  b => b.user?._id === id
);

        setBookings(userBookings);
      })
      .catch(() => setBookings([]));
  }, [id]);

const cancelBooking = async (bookingId) => {
  if (!window.confirm("Are you sure you want to cancel this booking?")) return;

  try {
    const token = localStorage.getItem('ucab_admin_token');

    await API.put(
      `/bookings/admin/${bookingId}/status`,
      { status: "Cancelled" },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setBookings(prev =>
      prev.map(b =>
        b._id === bookingId ? { ...b, status: "Cancelled" } : b
      )
    );

  } catch (err) {
    console.log(err.response?.data);
    alert("Failed to cancel booking");
  }
};

  return (
    <>
      <Anav />
      <div className="container py-4">
        <h4>Bookings for User: {id}</h4>

        {bookings.length === 0 ? (
          <p>No bookings found</p>
        ) : (
          <table className="table table-bordered">
           <thead className="table-warning">
  <tr>
    <th>Car Name</th>
    <th>Pickup</th>
    <th>Drop</th>
    <th>Fare</th>
    <th>Status</th>
    <th>Operation</th>
  </tr>
</thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
  <td>{b.car?.carModel || 'N/A'}</td>
  <td>{b.pickupCity}</td>
  <td>{b.dropCity}</td>
  <td>₹{b.totalAmount}</td>

  {/* ✅ STATUS WITH COLOR */}
  <td>
    <span className={`badge ${
      b.status === 'Booked' ? 'bg-success' :
      b.status === 'Cancelled' ? 'bg-danger' :
      b.status === 'Completed' ? 'bg-primary' :
      'bg-secondary'
    }`}>
      {b.status}
    </span>
  </td>

  {/* ✅ CANCEL BUTTON */}
  <td>
    {b.status !== 'Cancelled' && (
      <button
        className="btn btn-sm btn-danger"
        onClick={() => cancelBooking(b._id)}
      >
        Cancel
      </button>
    )}
  </td>
</tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}