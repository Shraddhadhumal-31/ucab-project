const MyBooking = require('../models/MyBookingSchema');
const Car = require('../models/CarSchema');

const bookRide = async (req, res) => {
  try {
    const userId = req.user._id;
    const {
      carId, pickupState, pickupCity, pickupAddress,
      dropState, dropCity, dropAddress,
      pickupDate, pickupTime, dropDate, dropTime, totalAmount
    } = req.body;
    if (!carId || !pickupState || !pickupCity || !dropState || !dropCity || !pickupDate || !pickupTime || !dropDate || !dropTime || totalAmount == null) {
      return res.status(400).json({ success: false, message: 'Missing required booking fields' });
    }
    const car = await Car.findById(carId);
    if (!car) return res.status(404).json({ success: false, message: 'Car not found' });
    const booking = await MyBooking.create({
      user: userId, car: carId,
      pickupState, pickupCity, pickupAddress: pickupAddress || '',
      dropState, dropCity, dropAddress: dropAddress || '',
      pickupDate: new Date(pickupDate), pickupTime,
      dropDate: new Date(dropDate), dropTime,
      totalAmount: Number(totalAmount), status: 'Booked'
    });
    const populated = await MyBooking.findById(booking._id).populate('car').populate('user', 'name email');
    res.status(201).json({ success: true, booking: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await MyBooking.find({ user: req.user._id })
      .populate('car')
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await MyBooking.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status },
      { new: true }
    );

    res.json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateBookingStatusAdmin = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await MyBooking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const booking = await MyBooking.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, message: 'Booking cancelled' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getAllBookingsAdmin = async (req, res) => {
  try {
    const bookings = await MyBooking.find().populate('car').populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  bookRide,
  getMyBookings,
  updateBookingStatus,
  deleteBooking,
  getAllBookingsAdmin,
  updateBookingStatusAdmin
};