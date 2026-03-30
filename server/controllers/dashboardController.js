const Booking = require('../models/Booking');
const Payment = require('../models/Payment');

exports.getStats = async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const totalBookings = await Booking.countDocuments();
        const bookingsToday = await Booking.countDocuments({ createdAt: { $gte: today } });
        
        // Financial Stats from all bookings
        const allBookings = await Booking.find({}, 'totalAmount advancePaid');
        const financialSummary = allBookings.reduce((acc, curr) => {
            acc.totalBusinessValue += (curr.totalAmount || 0);
            acc.paidAmount += (curr.advancePaid || 0);
            acc.dueAmount += ((curr.totalAmount || 0) - (curr.advancePaid || 0));
            return acc;
        }, { totalBusinessValue: 0, paidAmount: 0, dueAmount: 0 });
        
        // Revenue Today (Actual cash flow today from Payment records)
        const revenueTodayRecords = await Payment.find({ 
            paymentDate: { $gte: today } 
        });
        const revenueToday = revenueTodayRecords.reduce((acc, curr) => acc + curr.amount, 0);

        const recentBookings = await Booking.find()
            .populate('customer', 'name')
            .sort({ createdAt: -1 })
            .limit(5);

        res.json({
            totalBookings,
            bookingsToday,
            totalBusinessValue: financialSummary.totalBusinessValue,
            paidAmount: financialSummary.paidAmount,
            dueAmount: financialSummary.dueAmount,
            revenueToday,
            recentBookings
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
