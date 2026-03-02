import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Anav from '../../components/Anav';

export default function UserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get('/admin/users').then(({ data }) => {
      const u = data.users?.find(x => x._id === id);
      if (u) { setName(u.name); setEmail(u.email); }
    }).catch(() => {});
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.put(`/admin/users/${id}`, { name, email });
      navigate('/admin/users');
    } catch (e) {
      alert(e.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Anav />
      <div className="container py-4">
        <h3 className="mb-4">Edit User</h3>
        <form onSubmit={handleSubmit} className="card card-ucab p-4" style={{ maxWidth: 400 }}>
          <input type="text" className="form-control mb-3" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
          <input type="email" className="form-control mb-3" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <button type="submit" className="btn btn-warning" disabled={loading}>Update</button>
        </form>
      </div>
    </>
  );
}
