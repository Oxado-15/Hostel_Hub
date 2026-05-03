const BookingRequest = require('../models/BookingRequest');
const Room = require('../models/Room');
const User = require('../models/User');

const getAllRequests = async (req, res) => {
    try {
        const requests = await BookingRequest.find()
            .populate('studentId', 'name rollNumber branch')
            .populate('requestedRoomId', 'roomNumber blockName floorNumber vacantSeats occupiedSeats capacity status');
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

const approveRequest = async (req, res) => {
    try {
        const request = await BookingRequest.findById(req.params.id);
        if (!request || request.status !== 'pending') {
            return res.status(400).json({ message: 'Invalid request' });
        }

        const room = await Room.findById(request.requestedRoomId);
        if (!room) {
            return res.status(400).json({ message: 'Requested room not found' });
        }

        if (room.vacantSeats === 0) {
            return res.status(400).json({ message: 'Room is already full' });
        }

        // Update current Request
        request.status = 'approved';
        request.resolvedAt = new Date();
        await request.save();

        // Update Room
        room.occupiedSeats += 1;
        room.listOfStudents.push(request.studentId);
        await room.save();

        // Update User
        await User.findByIdAndUpdate(request.studentId, { roomAllocated: room._id });

        // IMPORTANT: Decline all other pending requests for this student
        await BookingRequest.updateMany(
            { 
                studentId: request.studentId, 
                _id: { $ne: request._id },
                status: 'pending' 
            },
            { 
                status: 'declined', 
                adminMessage: 'Automatically declined because another room was approved.',
                resolvedAt: new Date()
            }
        );

        res.json({ message: 'Booking approved successfully' });
    } catch (error) {
        console.error("Admin Approval Error:", error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

const declineRequest = async (req, res) => {
    try {
        const { adminMessage } = req.body;
        const request = await BookingRequest.findById(req.params.id);
        
        if (!request || request.status !== 'pending') {
            return res.status(400).json({ message: 'Invalid request' });
        }

        request.status = 'declined';
        request.adminMessage = adminMessage;
        request.resolvedAt = new Date();
        await request.save();

        res.json({ message: 'Booking declined' });
    } catch (error) {
        console.error("Admin Decline Error:", error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    getAllRequests,
    approveRequest,
    declineRequest
};
