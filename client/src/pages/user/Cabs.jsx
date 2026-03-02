import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import Unav from '../../components/Unav';

export default function Cabs() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState('');
  const [carType, setCarType] = useState('');
  const [sort, setSort] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (carType) params.set('carType', carType);
    if (sort) params.set('sort', sort);
    API.get(`/cars?${params}`).then(({ data }) => setCars(data.cars || [])).catch(() => setCars([]));
  }, [search, carType, sort]);

  return (
    <>
      <Unav />
      <div className="container py-4">
        <h3 className="text-center mb-4">Available Cabs</h3>
        <div className="row g-2 mb-4">
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Search by car name" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Search by car type" value={carType} onChange={e => setCarType(e.target.value)} />
          </div>
          <div className="col-md-4">
            <button type="button" className="btn btn-warning w-100" onClick={() => setSort(sort === 'price-asc' ? 'price-desc' : 'price-asc')}>
              Sort Price: {sort === 'price-asc' ? 'Low to High' : sort === 'price-desc' ? 'High to Low' : 'Low to High'}
            </button>
          </div>
        </div>
        <div className="row g-4">
          {cars.map((car) => (
            <div key={car._id} className="col-md-4">
              <div className="card card-ucab h-100">
                {car.carImage ? <img src={car.carImage.startsWith('http') ? car.carImage : (import.meta.env.VITE_API_URL || 'http://localhost:8000') + car.carImage} className="card-img-top" alt={car.carModel} style={{ height: 160, objectFit: 'cover' }} /> : <div className="card-img-top bg-light d-flex align-items-center justify-content-center" style={{ height: 160 }}><span className="display-4">🚗</span></div>}
                <div className="card-body">
                  <h5 className="card-title">{car.carModel}</h5>
                  <p className="card-text small mb-1"><strong>Type:</strong> {car.carType}</p>
                  <p className="card-text small mb-1"><strong>Car No:</strong> {car.carNo}</p>
                  <p className="card-text small mb-1"><strong>Driver:</strong> {car.driverName}</p>
                  <p className="card-text small mb-2"><strong>Fare:</strong> ₹{car.pricePerKm}/Km</p>
                  <Link to={`/user/book/${car._id}`} className="btn btn-warning w-100">Book Cab</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cars.length === 0 && <p className="text-center text-muted mt-4">No cabs found.</p>}
      </div>
    </>
  );
}
