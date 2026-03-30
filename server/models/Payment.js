const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: ['Advance', 'Partial', 'Full'], default: 'Partial' },
    paymentDate: { type: Date, default: Date.now },
    method: { type: String, default: 'Cash' }, // Cash, Online, Bank
    status: { type: String, enum: ['Paid', 'Pending', 'Failed'], default: 'Paid' }
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
