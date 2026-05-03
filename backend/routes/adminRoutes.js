const express = require('express');
const router = express.Router();
const { getAllRequests, approveRequest, declineRequest } = require('../controllers/adminController');

router.get('/requests', getAllRequests);
router.post('/requests/:id/approve', approveRequest);
router.post('/requests/:id/decline', declineRequest);

module.exports = router;
