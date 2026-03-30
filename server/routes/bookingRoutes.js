const express = require('express');
const { 
    createBooking, 
    getBooking360, 
    getBookings, 
    addPassenger, 
    addPayment,
    updateBooking,
    deleteBooking 
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect);

router.post('/', createBooking);
router.get('/', getBookings);
router.get('/:id', getBooking360);
router.patch('/:id', updateBooking);
router.delete('/:id', deleteBooking);
router.post('/:id/passenger', addPassenger);
router.post('/:id/payment', addPayment);

module.exports = router;
