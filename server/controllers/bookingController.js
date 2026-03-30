const Booking = require('../models/Booking');
const Passenger = require('../models/Passenger');
const Payment = require('../models/Payment');
const Customer = require('../models/Customer');

// Helper to generate PNR
const generatePNR = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
};

exports.createBooking = async (req, res) => {
    try {
        const { pnr, customerId, mode, from, to, dateOfJourney, className, passengers, totalAmount, advancePaid } = req.body;
        
        const finalPnr = pnr || generatePNR(); 
        const booking = new Booking({
            pnr: finalPnr,
            customer: customerId,
            mode,
            route: { from, to },
            dateOfJourney,
            class: className,
            totalAmount,
            advancePaid,
            createdBy: req.user._id
        });

        const savedBooking = await booking.save();

        // Create passengers
        if (passengers && passengers.length > 0) {
            const passengerData = passengers.map(p => ({ ...p, booking: savedBooking._id }));
            await Passenger.insertMany(passengerData);
        }

        // Create initial payment if any
        if (advancePaid > 0) {
            await Payment.create({
                booking: savedBooking._id,
                amount: advancePaid,
                type: 'Advance',
                status: 'Paid'
            });
        }

        res.status(201).json(savedBooking);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'PNR Number already exists. Please use a unique PNR.' });
        }
        res.status(500).json({ message: error.message });
    }
};

exports.getBooking360 = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('customer')
            .populate('createdBy', 'name');
        
        if (!booking) return res.status(404).json({ message: 'Booking not found' });

        const passengers = await Passenger.find({ booking: booking._id });
        const payments = await Payment.find({ booking: booking._id }).sort({ paymentDate: -1 });

        res.json({
            booking,
            passengers,
            payments
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate('customer', 'name phone').sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addPassenger = async (req, res) => {
    try {
        const { name, gender, age, seatPreference } = req.body;
        const passenger = await Passenger.create({
            booking: req.params.id,
            name,
            gender,
            age,
            seatPreference
        });
        res.status(201).json(passenger);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addPayment = async (req, res) => {
    try {
        const { amount, type, method } = req.body;
        const payment = await Payment.create({
            booking: req.params.id,
            amount,
            type,
            method
        });

        // Update booking advancePaid
        const booking = await Booking.findById(req.params.id);
        booking.advancePaid += Number(amount);
        await booking.save();

        res.status(201).json(payment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateBooking = async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });

        // Deleting related data
        await Passenger.deleteMany({ booking: booking._id });
        await Payment.deleteMany({ booking: booking._id });
        await booking.deleteOne();

        res.json({ message: 'Booking deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
