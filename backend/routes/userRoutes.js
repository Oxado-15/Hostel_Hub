const express = require('express');
const router = express.Router();
const { updateProfile, getProfile } = require('../controllers/userController');

router.get('/:id', getProfile);
router.put('/:id', updateProfile);

module.exports = router;
