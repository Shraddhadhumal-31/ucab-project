import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Uhome from './pages/user/Uhome';
import Cabs from './pages/user/Cabs';
import BookCab from './pages/user/BookCab';
import MyBookings from './pages/user/MyBookings';

import Alogin from './pages/admin/Alogin';
import Ahome from './pages/admin/Ahome';
import Users from './pages/admin/Users';
import UserEdit from './pages/admin/UserEdit';
import Acabs from './pages/admin/Acabs';
import Acabedit from './pages/admin/Acabedit';
import Addcar from './pages/admin/Addcar';
import Bookings from './pages/admin/Bookings';
import UserView from './pages/admin/UserView'; // ✅ ADDED

function PrivateUser({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function PrivateAdmin({ children }) {
  const { admin } = useAuth();
  if (!admin) return <Navigate to="/admin/login" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User */}
        <Route path="/user" element={<PrivateUser><Uhome /></PrivateUser>} />
        <Route path="/user/cabs" element={<PrivateUser><Cabs /></PrivateUser>} />
        <Route path="/user/book/:id" element={<PrivateUser><BookCab /></PrivateUser>} />
        <Route path="/user/my-bookings" element={<PrivateUser><MyBookings /></PrivateUser>} />

        {/* Admin */}
        <Route path="/admin/login" element={<Alogin />} />
        <Route path="/admin" element={<PrivateAdmin><Ahome /></PrivateAdmin>} />
        <Route path="/admin/users" element={<PrivateAdmin><Users /></PrivateAdmin>} />

        {/* ✅ VIEW USER */}
        <Route path="/admin/user/:id" element={<PrivateAdmin><UserView /></PrivateAdmin>} />

        <Route path="/admin/users/edit/:id" element={<PrivateAdmin><UserEdit /></PrivateAdmin>} />
        <Route path="/admin/cabs" element={<PrivateAdmin><Acabs /></PrivateAdmin>} />
        <Route path="/admin/cabs/edit/:id" element={<PrivateAdmin><Acabedit /></PrivateAdmin>} />
        <Route path="/admin/add-cab" element={<PrivateAdmin><Addcar /></PrivateAdmin>} />
        <Route path="/admin/bookings" element={<PrivateAdmin><Bookings /></PrivateAdmin>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}