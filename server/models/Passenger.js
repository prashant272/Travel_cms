const mongoose = require('mongoose');

const passengerSchema = new mongoose.Schema({
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    name: { type: String, required: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'] },
    age: { type: Number },
    seatPreference: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Passenger', passengerSchema);
