import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Unav from '../../components/Unav';

const INDIAN_STATES = ['Andhra Pradesh', 'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Delhi', 'Uttar Pradesh', 'Rajasthan', 'Gujarat', 'West Bengal', 'Noida', 'Pune', 'Mumbai', 'Chennai', 'Bangalore', 'Hyderabad'];
const CITIES_BY_STATE = { 'Noida': ['Noida', 'Greater Noida'], 'Pune': ['Pune', 'Pimpri'], 'Mumbai': ['Mumbai', 'Thane'], 'Delhi': ['New Delhi', 'North Delhi'], 'Rajasthan': ['Jaipur', 'Udaipur'], 'Maharashtra': ['Mumbai', 'Pune', 'Nagpur'] };

export default function BookCab() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [pickupState, setPickupState] = useState('');
  const [pickupCity, setPickupCity] = useState('');
  const [pickupAddress, setPickupAddress] = useState('');
  const [dropState, setDropState] = useState('');
  const [dropCity, setDropCity] = useState('');
  const [dropAddress, setDropAddress] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [dropDate, setDropDate] = useState('');
  const [dropTime, setDropTime] = useState('');
  const [estimatedFare, setEstimatedFare] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    API.get(`/cars/${id}`).then(({ data }) => setCar(data.car)).catch(() => setCar(null));
  }, [id]);

  const estimateFare = () => {
    if (!car) return;
    const dist = 50;
    setEstimatedFare(Math.round(car.pricePerKm * dist));
  };

  const handleBook = async (e) => {
    e.preventDefault();
    setErr('');
    
    if (pickupCity === dropCity) {
    setErr("Pickup and Drop cannot be same");
    return;
  }

  if (!estimatedFare) {
    setErr('Click Calculate Fare first');
    return;
  }
  setLoading(true);
    try {
      const { data } = await API.post('/bookings/book', {
        carId: id, pickupState, pickupCity, pickupAddress, dropState, dropCity, dropAddress,
        pickupDate, pickupTime, dropDate, dropTime, totalAmount: estimatedFare
      });
      if (data.success) {
      alert("🎉 Booking Successful!");
      navigate('/user/my-bookings');
       return;
      }
      setErr(data.message || 'Booking failed');
    } catch (e) {
      setErr(e.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

if (!car) {
  return (
    <>
      <Unav />
      <div className="container py-4 text-center">
        <div className="spinner-border text-warning"></div>
        <p>Loading car details...</p>
      </div>
    </>
  );
}
  const states = [...new Set([...INDIAN_STATES, pickupState, dropState].filter(Boolean))];
  const getCities = (state) => CITIES_BY_STATE[state] || [state || 'City'];

  return (
    <>
      <Unav />
      <div className="container py-4">
        <h3 className="mb-4">Book a Ride</h3>
        {err && <div className="alert alert-danger">{err}</div>}
        
        <div className="card p-3 mb-4 shadow-sm">
          <h5 className="text-warning">{car.carModel} ({car.carType})</h5>
          <p><strong>Driver:</strong> {car.driverName}</p>
          <p><strong>Price/km:</strong> ₹{car.pricePerKm}</p>
        </div>
        <form onSubmit={handleBook} className="card card-ucab p-4">
          <div className="row g-3 mb-3">
            <div className="col-12"><strong>Pickup Location</strong></div>
            <div className="col-md-4">
              <select className="form-select" value={pickupState} onChange={e => { setPickupState(e.target.value); setPickupCity(''); }} required>
                <option value="">Select State</option>
                {states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select" value={pickupCity} onChange={e => setPickupCity(e.target.value)} required>
                <option value="">Select City</option>
                {getCities(pickupState).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <input type="text" className="form-control" placeholder="Address" value={pickupAddress} onChange={e => setPickupAddress(e.target.value)} />
            </div>
          </div>
          <div className="row g-3 mb-3">
            <div className="col-12"><strong>Drop Location</strong></div>
            <div className="col-md-4">
              <select className="form-select" value={dropState} onChange={e => { setDropState(e.target.value); setDropCity(''); }} required>
                <option value="">Select State</option>
                {states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select" value={dropCity} onChange={e => setDropCity(e.target.value)} required>
                <option value="">Select City</option>
                {getCities(dropState).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <input type="text" className="form-control" placeholder="Address" value={dropAddress} onChange={e => setDropAddress(e.target.value)} />
            </div>
          </div>
          <div className="row g-3 mb-3">
            <div className="col-md-3">
              <label className="form-label text-warning small">Pickup Date</label>
              <input type="date" className="form-control" value={pickupDate} onChange={e => setPickupDate(e.target.value)} required />
            </div>
            <div className="col-md-3">
              <label className="form-label text-warning small">Pickup Time</label>
              <input type="time" className="form-control" value={pickupTime} onChange={e => setPickupTime(e.target.value)} required />
            </div>
            <div className="col-md-3">
              <label className="form-label text-warning small">Drop Date</label>
              <input type="date" className="form-control" value={dropDate} onChange={e => setDropDate(e.target.value)} required />
            </div>
            <div className="col-md-3">
              <label className="form-label text-warning small">Drop Time</label>
              <input type="time" className="form-control" value={dropTime} onChange={e => setDropTime(e.target.value)} required />
            </div>
          </div>
          <div className="d-flex gap-2 flex-wrap">
            <button type="button" className="btn btn-warning" onClick={estimateFare}>Calculate Fare</button>
            {estimatedFare != null && (
            <span className="align-self-center fw-bold text-success">
              Estimated Fare: ₹{estimatedFare}
            </span>
            )}
          </div>
          <hr />
          <button type="submit" className="btn btn-warning" disabled={loading}>
           {loading ? "Booking..." : "Book Ride"}
          </button>
        </form>
      </div>
    </>
  );
}
