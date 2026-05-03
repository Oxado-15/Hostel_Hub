const express = require('express');
const router = express.Router();
const { 
    saveRoom, getSavedRooms, removeSavedRoom,
    markNotInterested, getNotInterestedRooms, removeNotInterestedRoom
} = require('../controllers/listController');

// Saved Rooms
router.post('/saved', saveRoom);
router.get('/saved/:studentId', getSavedRooms);
router.delete('/saved/:studentId/:roomId', removeSavedRoom);

// Not Interested Rooms
router.post('/not-interested', markNotInterested);
router.get('/not-interested/:studentId', getNotInterestedRooms);
router.delete('/not-interested/:studentId/:roomId', removeNotInterestedRoom);

module.exports = router;
