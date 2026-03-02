const express = require('express');
const { getAllCars, getCarById, addCar, updateCar, deleteCar } = require('../controllers/carController');
const { protectAdmin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/multer');

const router = express.Router();
router.get('/', getAllCars);
router.get('/:id', getCarById);
router.post('/', protectAdmin, upload.single('carImage'), addCar);
router.put('/:id', protectAdmin, upload.single('carImage'), updateCar);
router.delete('/:id', protectAdmin, deleteCar);

module.exports = router;
