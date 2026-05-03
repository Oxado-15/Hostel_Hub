const express = require('express');
const router = express.Router();
const { exportExcel, exportPdf } = require('../controllers/exportController');

router.get('/excel', exportExcel);
router.get('/pdf', exportPdf);

module.exports = router;
