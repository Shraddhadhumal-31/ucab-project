const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
  driverName: { type: String, required: true, trim: true },
  carModel: { type: String, required: true, trim: true },
  carType: { type: String, required: true, trim: true },
  carNo: { type: String, required: true, trim: true },
  pricePerKm: { type: Number, required: true, default: 10 },
  carImage: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Car', CarSchema);
