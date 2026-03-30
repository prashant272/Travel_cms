const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    pnr: { type: String, required: true, unique: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    mode: { type: String, enum: ['Air', 'Rail', 'Car'], required: true },
    route: {
        from: { type: String, required: true },
        to: { type: String, required: true }
    },
    dateOfJourney: { type: Date, required: true },
    class: { type: String },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' },
    totalAmount: { type: Number, default: 0 },
    advancePaid: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
