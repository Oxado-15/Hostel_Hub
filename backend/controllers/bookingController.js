const BookingRequest = require('../models/BookingRequest');

const createBooking = async (req, res) => {
    try {
        const { studentId, requestedRoomId, reason } = req.body;

        // Check if student already requested THIS specific room
        const duplicateRequest = await BookingRequest.findOne({
            studentId,
            requestedRoomId,
            status: 'pending'
        });
        if (duplicateRequest) {
            return res.status(400).json({ message: 'You have already requested this specific room.' });
        }

        // Check if student already has an approved room
        const approvedRequest = await BookingRequest.findOne({
            studentId,
            status: 'approved'
        });
        if (approvedRequest) {
            return res.status(400).json({ message: 'You already have an approved room allocation. You cannot request more rooms.' });
        }

        const booking = await BookingRequest.create({
            studentId,
            requestedRoomId,
            reason
        });

        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

const getStudentBookings = async (req, res) => {
    try {
        const bookings = await BookingRequest.find({ studentId: req.params.studentId }).populate('requestedRoomId');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    createBooking,
    getStudentBookings
};
