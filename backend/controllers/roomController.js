const Room = require('../models/Room');

const getAllRooms = async (req, res) => {
    try {
        const rooms = await Room.find({}).sort({ blockName: 1, floorNumber: 1, roomNumber: 1 });
        res.json(rooms);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

const getRoomById = async (req, res) => {
    try {
        const room = await Room.findById(req.params.id).populate('listOfStudents', 'name branch section rollNumber');
        if (room) {
            res.json(room);
        } else {
            res.status(404).json({ message: 'Room not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    getAllRooms,
    getRoomById
};
