import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import Anav from '../../components/Anav';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

export default function Ahome() {
  const [counts, setCounts] = useState({ users: 0, cars: 0, bookings: 0 });
  const [cabs, setCabs] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('ucab_admin_token');
    const h = { headers: { Authorization: `Bearer ${token}` } };

    Promise.all([
      API.get('/admin/users', h),
      API.get('/cars', h),
      API.get('/admin/bookings', h)
    ])
      .then(([u, c, b]) => {
        setCounts({
          users: u.data.users?.length || 0,
          cars: c.data.cars?.length || 0,
          bookings: b.data.bookings?.length || 0
        });

        setCabs(c.data.cars || []);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <Anav />
      <div className="container py-4">
        <h3 className="text-center mb-4">Dashboard</h3>

        {/* TOP CARDS */}
        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <div className="card card-ucab p-4 text-center bg-warning bg-opacity-25 shadow-sm">
              <h6 className="text-uppercase border-bottom pb-2">Users</h6>
              <h2>{counts.users}</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card card-ucab p-4 text-center bg-warning bg-opacity-25 shadow-sm">
              <h6 className="text-uppercase border-bottom pb-2">Cabs</h6>
              <h2>{counts.cars}</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card card-ucab p-4 text-center bg-warning bg-opacity-25 shadow-sm">
              <h6 className="text-uppercase border-bottom pb-2">Bookings</h6>
              <h2>{counts.bookings}</h2>
            </div>
          </div>
        </div>

        {/* ✅ GRAPH SECTION (RECHARTS) */}
        <div className="card card-ucab p-4 d-flex justify-content-center shadow-sm">
          <BarChart
            width={500}
            height={300}
            data={[
              { name: 'Users', value: counts.users },
              { name: 'Cabs', value: counts.cars },
              { name: 'Bookings', value: counts.bookings }
            ]}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#f4a300" radius={[10, 10, 0, 0]} />
          </BarChart>
        </div>

        {/* ✅ CABS LIST */}
        <div className="card card-ucab p-4 mt-4 shadow-sm">
          <h5 className="mb-3">Available Cabs</h5>

          {cabs.length === 0 ? (
            <p>No cabs available</p>
          ) : (
            cabs.map((cab) => (
              <div key={cab._id} className="border p-3 mb-2 rounded">
                <strong>{cab.carModel}</strong> ({cab.carType}) <br />
                Driver: {cab.driverName} <br />
                Car No: {cab.carNo} <br />
                Price: ₹{cab.pricePerKm}/km
              </div>
            ))
          )}

          <Link to="/admin/cabs" className="btn btn-warning mt-3">
            View All Cabs
          </Link>
        </div>
      </div>
    </>
  );
}