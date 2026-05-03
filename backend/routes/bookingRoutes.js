const express = require('express');
const router = express.Router();
const { createBooking, getStudentBookings } = require('../controllers/bookingController');

router.post('/', createBooking);
router.get('/student/:studentId', getStudentBookings);

module.exports = router;
