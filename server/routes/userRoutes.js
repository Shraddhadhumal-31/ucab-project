const express = require('express');
const { register, login, getProfile } = require('../controllers/userController');
const { protectUser } = require('../middlewares/authMiddleware');

const router = express.Router();
router.post('/register', register);
router.post('/login', login);
router.get('/profile', protectUser, getProfile);

module.exports = router;
