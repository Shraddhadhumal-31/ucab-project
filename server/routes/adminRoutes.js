const express = require('express');
const { register, login, getUsers, updateUser, deleteUser } = require('../controllers/adminController');
const { getAllBookingsAdmin } = require('../controllers/bookingController');
const { protectAdmin } = require('../middlewares/authMiddleware');

const router = express.Router();
router.post('/register', register);
router.post('/login', login);
router.get('/users', protectAdmin, getUsers);
router.put('/users/:id', protectAdmin, updateUser);
router.delete('/users/:id', protectAdmin, deleteUser);
router.get('/bookings', protectAdmin, getAllBookingsAdmin);

module.exports = router;
