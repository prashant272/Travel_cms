const Customer = require('../models/Customer');
const Booking = require('../models/Booking');

exports.createCustomer = async (req, res) => {
    try {
        const { name, phone, email, address } = req.body;
        const customerExists = await Customer.findOne({ phone });
        if (customerExists) return res.json(customerExists); // Auto-detect existing customer

        const customer = await Customer.create({ name, phone, email, address });
        res.status(201).json(customer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find().sort({ createdAt: -1 });
        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);
        if (!customer) return res.status(404).json({ message: 'Customer not found' });
        
        const bookings = await Booking.find({ customer: customer._id }).sort({ dateOfJourney: -1 });
        res.json({ customer, bookings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.searchCustomer = async (req, res) => {
    const { phone } = req.query;
    try {
        const customer = await Customer.findOne({ phone });
        if (!customer) return res.json(null); // Return null instead of 404 to avoid console warnings
        res.json(customer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
