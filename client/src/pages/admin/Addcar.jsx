import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Anav from '../../components/Anav';

export default function Addcar() {
  const navigate = useNavigate();
  const [driverName, setDriverName] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carType, setCarType] = useState('');
  const [carNo, setCarNo] = useState('');
  const [pricePerKm, setPricePerKm] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('driverName', driverName);
      formData.append('carModel', carModel);
      formData.append('carType', carType);
      formData.append('carNo', carNo);
      formData.append('pricePerKm', pricePerKm);
      if (file) formData.append('carImage', file);
      const { data } = await API.post('/cars', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      if (data.success) navigate('/admin/cabs');
      else setErr(data.message || 'Failed');
    } catch (e) {
      setErr(e.response?.data?.message || 'Failed to add car');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Anav />
      <div className="container py-4">
        <h3 className="text-center mb-4">Add Car</h3>
        {err && <div className="alert alert-danger">{err}</div>}
        <form onSubmit={handleSubmit} className="card card-ucab p-4 mx-auto" style={{ maxWidth: 500 }}>
          <input type="text" className="form-control mb-3" placeholder="Driver Name" value={driverName} onChange={e => setDriverName(e.target.value)} required />
          <input type="text" className="form-control mb-3" placeholder="Car Model" value={carModel} onChange={e => setCarModel(e.target.value)} required />
          <input type="text" className="form-control mb-3" placeholder="Car Type" value={carType} onChange={e => setCarType(e.target.value)} required />
          <input type="text" className="form-control mb-3" placeholder="Car No" value={carNo} onChange={e => setCarNo(e.target.value)} required />
          <input type="number" className="form-control mb-3" placeholder="Price" value={pricePerKm} onChange={e => setPricePerKm(e.target.value)} required />
          <label className="form-label">Car Image</label>
          <input type="file" className="form-control mb-3" accept="image/*" onChange={e => setFile(e.target.files[0])} />
          <button type="submit" className="btn btn-warning" disabled={loading}>Submit</button>
        </form>
      </div>
    </>
  );
}
