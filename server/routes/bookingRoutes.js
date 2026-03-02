const express = require('express');
const { bookRide, getMyBookings, updateBookingStatus, deleteBooking } = require('../controllers/bookingController');
const { protectUser } = require('../middlewares/authMiddleware');

const router = express.Router();
router.post('/book', protectUser, bookRide);
router.get('/my', protectUser, getMyBookings);
router.put('/:id/status', protectUser, updateBookingStatus);
router.delete('/:id', protectUser, deleteBooking);

module.exports = router;
