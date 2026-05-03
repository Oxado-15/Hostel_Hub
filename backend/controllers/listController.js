const SavedRoom = require('../models/SavedRoom');
const NotInterested = require('../models/NotInterested');

// Save a room
const saveRoom = async (req, res) => {
    try {
        const { studentId, roomId } = req.body;
        const exists = await SavedRoom.findOne({ studentId, roomId });
        if (exists) return res.status(400).json({ message: 'Room already saved' });

        await SavedRoom.create({ studentId, roomId });
        res.status(201).json({ message: 'Room saved for later' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get saved rooms
const getSavedRooms = async (req, res) => {
    try {
        const saved = await SavedRoom.find({ studentId: req.params.studentId }).populate('roomId');
        res.json(saved);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Remove saved room
const removeSavedRoom = async (req, res) => {
    try {
        await SavedRoom.findOneAndDelete({ studentId: req.params.studentId, roomId: req.params.roomId });
        res.json({ message: 'Removed from saved rooms' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Mark not interested
const markNotInterested = async (req, res) => {
    try {
        const { studentId, roomId } = req.body;
        const exists = await NotInterested.findOne({ studentId, roomId });
        if (exists) return res.status(400).json({ message: 'Room already marked as not interested' });

        await NotInterested.create({ studentId, roomId });
        res.status(201).json({ message: 'Room marked as not interested' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get not interested rooms
const getNotInterestedRooms = async (req, res) => {
    try {
        const lists = await NotInterested.find({ studentId: req.params.studentId }).populate('roomId');
        res.json(lists);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Remove not interested room
const removeNotInterestedRoom = async (req, res) => {
    try {
        await NotInterested.findOneAndDelete({ studentId: req.params.studentId, roomId: req.params.roomId });
        res.json({ message: 'Removed from not interested' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    saveRoom,
    getSavedRooms,
    removeSavedRoom,
    markNotInterested,
    getNotInterestedRooms,
    removeNotInterestedRoom
};
