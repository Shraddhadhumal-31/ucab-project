const mongoose = require('mongoose');

const MyBookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  car: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true },
  pickupState: { type: String, required: true },
  pickupCity: { type: String, required: true },
  pickupAddress: { type: String, default: '' },
  dropState: { type: String, required: true },
  dropCity: { type: String, required: true },
  dropAddress: { type: String, default: '' },
  pickupDate: { type: Date, required: true },
  pickupTime: { type: String, required: true },
  dropDate: { type: Date, required: true },
  dropTime: { type: String, required: true },
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['Booked', 'On the Way', 'Completed', 'Cancelled'], default: 'Booked' },
}, { timestamps: true });

module.exports = mongoose.model('MyBooking', MyBookingSchema);
