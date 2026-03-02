import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import Anav from '../../components/Anav';

export default function Acabs() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    API.get('/cars').then(({ data }) => setCars(data.cars || [])).catch(() => setCars([]));
  }, []);

  const deleteCar = async (id) => {
    if (!window.confirm('Delete this cab?')) return;
    try {
      await API.delete(`/cars/${id}`);
      setCars(prev => prev.filter(c => c._id !== id));
    } catch (e) {
      alert(e.response?.data?.message || 'Failed');
    }
  };

  return (
    <>
      <Anav />
      <div className="container py-4">
        <h3 className="text-center mb-4">Cabs</h3>
        <div className="row g-4">
          {cars.map((car) => (
            <div key={car._id} className="col-md-4">
              <div className="card card-ucab h-100">
                {car.carImage ? <img src={car.carImage.startsWith('http') ? car.carImage : (import.meta.env.VITE_API_URL || 'http://localhost:8000') + car.carImage} className="card-img-top" alt={car.carModel} style={{ height: 140, objectFit: 'cover' }} /> : <div className="card-img-top bg-light" style={{ height: 140 }} />}
                <div className="card-body">
                  <h6>{car.carModel} - {car.carType}</h6>
                  <p className="small mb-1">{car.carNo} · {car.driverName}</p>
                  <p className="small mb-2">₹{car.pricePerKm}/Km</p>
                  <Link to={`/admin/cabs/edit/${car._id}`} className="btn btn-sm btn-warning me-1">Edit</Link>
                  <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteCar(car._id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
