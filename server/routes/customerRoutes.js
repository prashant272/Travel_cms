const express = require('express');
const { createCustomer, getCustomers, getCustomerById, searchCustomer } = require('../controllers/customerController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect);

router.post('/', createCustomer);
router.get('/', getCustomers);
router.get('/search', searchCustomer);
router.get('/:id', getCustomerById);

module.exports = router;
