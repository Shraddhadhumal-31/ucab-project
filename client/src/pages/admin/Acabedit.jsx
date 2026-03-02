import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Anav from '../../components/Anav';

export default function Acabedit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [driverName, setDriverName] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carType, setCarType] = useState('');
  const [carNo, setCarNo] = useState('');
  const [pricePerKm, setPricePerKm] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get(`/cars/${id}`).then(({ data }) => {
      const c = data.car;
      if (c) {
        setCar(c);
        setDriverName(c.driverName);
        setCarModel(c.carModel);
        setCarType(c.carType);
        setCarNo(c.carNo);
        setPricePerKm(String(c.pricePerKm || ''));
      }
    }).catch(() => {});
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('driverName', driverName);
      formData.append('carModel', carModel);
      formData.append('carType', carType);
      formData.append('carNo', carNo);
      formData.append('pricePerKm', pricePerKm);
      if (file) formData.append('carImage', file);
      await API.put(`/cars/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      navigate('/admin/cabs');
    } catch (e) {
      alert(e.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

 if (!car) {
  return (
    <>
      <Anav />
      <div className="container py-4">
        <p>Loading...</p>
      </div>
    </>
  );
}
  return (
    <>
      <Anav />
      <div className="container py-4">
        <h3 className="mb-4">Edit Car Data</h3>
        <form onSubmit={handleSubmit} className="card card-ucab p-4" style={{ maxWidth: 500 }}>
          <input type="text" className="form-control mb-3" placeholder="Driver Name" value={driverName} onChange={e => setDriverName(e.target.value)} required />
          <input type="text" className="form-control mb-3" placeholder="Car Model" value={carModel} onChange={e => setCarModel(e.target.value)} required />
          <input type="text" className="form-control mb-3" placeholder="Car Type" value={carType} onChange={e => setCarType(e.target.value)} required />
          <input type="text" className="form-control mb-3" placeholder="Car No" value={carNo} onChange={e => setCarNo(e.target.value)} required />
          <input type="number" className="form-control mb-3" placeholder="Price per Km" value={pricePerKm} onChange={e => setPricePerKm(e.target.value)} required />
          <label className="form-label">Car Image</label>
          <input type="file" className="form-control mb-3" accept="image/*" onChange={e => setFile(e.target.files[0])} />
          <button type="submit" className="btn btn-warning" disabled={loading}>Update</button>
        </form>
      </div>
    </>
  );
}
