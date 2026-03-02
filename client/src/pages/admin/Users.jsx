import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // ✅ correct import
import API from '../../api/axios';
import Anav from '../../components/Anav';

export default function Users() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate(); // ✅ must be here (TOP inside component)

  useEffect(() => {
    API.get('/admin/users')
      .then(({ data }) => setUsers(data.users || []))
      .catch(() => setUsers([]));
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await API.delete(`/admin/users/${id}`);
      setUsers(prev => prev.filter(u => u._id !== id));
    } catch (e) {
      alert(e.response?.data?.message || 'Failed');
    }
  };

  return (
    <>
      <Anav />
      <div className="container py-4">
        <h3 className="text-center mb-4">Users</h3>

        <div className="table-responsive">
          <table className="table table-bordered bg-white rounded">
            <thead className="table-warning">
              <tr>
                <th>Sl/No</th>
                <th>User Id</th>
                <th>User Name</th>
                <th>Email</th>
                <th>Operation</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u, i) => (
                <tr key={u._id}>
                  <td>{i + 1}</td>
                  <td className="small">{u._id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>

                  <td>
                    <Link
                      to={`/admin/users/edit/${u._id}`}
                      className="btn btn-sm btn-outline-secondary me-1"
                    >
                      Edit
                    </Link>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger me-1"
                      onClick={() => deleteUser(u._id)}
                    >
                      Delete
                    </button>

                    {/* ✅ VIEW BUTTON FIXED */}
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => navigate(`/admin/user/${u._id}`)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </>
  );
}