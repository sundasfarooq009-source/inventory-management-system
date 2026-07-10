const express = require('express');
const router = express.Router();
const { getLowStockAlerts } = require('../controllers/inventoryController');
const { protect } = require('../middleware/authMiddleware');

router.get('/low-stock', protect, getLowStockAlerts);

module.exports = router;