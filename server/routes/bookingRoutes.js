const express = require('express');

const {
  bookRide,
  getMyBookings,
  updateBookingStatus,
  deleteBooking,
  updateBookingStatusAdmin
} = require('../controllers/bookingController');

const {
  protectUser,
  protectAdmin
} = require('../middlewares/authMiddleware');

const router = express.Router();

// USER ROUTES
router.post('/book', protectUser, bookRide);
router.get('/my', protectUser, getMyBookings);
router.put('/:id/status', protectUser, updateBookingStatus);
router.delete('/:id', protectUser, deleteBooking);

// ADMIN ROUTE
router.put('/admin/:id/status', protectAdmin, updateBookingStatusAdmin);

module.exports = router;