const Car = require('../models/CarSchema');

const getAllCars = async (req, res) => {
  try {
    const { search, carType, sort } = req.query;
    let query = {};
    if (search) query.carModel = new RegExp(search, 'i');
    if (carType) query.carType = new RegExp(carType, 'i');
    let q = Car.find(query);
    if (sort === 'price-asc') q = q.sort({ pricePerKm: 1 });
    if (sort === 'price-desc') q = q.sort({ pricePerKm: -1 });
    const cars = await q.lean();
    res.json({ success: true, cars });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ success: false, message: 'Car not found' });
    res.json({ success: true, car });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const addCar = async (req, res) => {
  try {
    const { driverName, carModel, carType, carNo, pricePerKm } = req.body;
    if (!driverName || !carModel || !carType || !carNo || !pricePerKm) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }
    const carImage = req.file ? `/uploads/${req.file.filename}` : '';
    const car = await Car.create({ driverName, carModel, carType, carNo, pricePerKm: Number(pricePerKm), carImage });
    res.status(201).json({ success: true, car });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateCar = async (req, res) => {
  try {
    const { driverName, carModel, carType, carNo, pricePerKm } = req.body;
    const updates = { driverName, carModel, carType, carNo, pricePerKm: pricePerKm ? Number(pricePerKm) : undefined };
    if (req.file) updates.carImage = `/uploads/${req.file.filename}`;
    Object.keys(updates).forEach(k => updates[k] === undefined && delete updates[k]);
    const car = await Car.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!car) return res.status(404).json({ success: false, message: 'Car not found' });
    res.json({ success: true, car });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) return res.status(404).json({ success: false, message: 'Car not found' });
    res.json({ success: true, message: 'Car deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getAllCars, getCarById, addCar, updateCar, deleteCar };
