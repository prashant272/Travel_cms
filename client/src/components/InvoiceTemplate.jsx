import React, { forwardRef } from 'react';
import { Plane } from 'lucide-react';
import { format } from 'date-fns';

const InvoiceTemplate = forwardRef(({ booking, passengers, payments }, ref) => {
    if (!booking) return null;
    
    const remainingDue = booking.totalAmount - booking.advancePaid;
    const paymentStatus = remainingDue <= 0 ? 'Paid' : (booking.advancePaid > 0 ? 'Partial' : 'Due');

    return (
        <div className="absolute left-[-9999px] top-0 overflow-hidden pointer-events-none">
            <div ref={ref} className="p-16 text-slate-900 bg-white invoice-print-container" style={{ width: '210mm', minHeight: '297mm', colorScheme: 'light' }}>
                <style>{`
                    .invoice-print-container {
                        font-family: 'Inter', system-ui, sans-serif !important;
                        color: #1e293b !important;
                        background-color: #ffffff !important;
                        line-height: 1.5 !important;
                    }
                    .invoice-print-container * {
                        box-sizing: border-box !important;
                        border-color: #e2e8f0 !important;
                    }
                    .invoice-print-container .premium-header {
                        display: flex !important;
                        justify-content: space-between !important;
                        align-items: center !important;
                        border-bottom: 2px solid #2563eb !important;
                        padding-bottom: 30px !important;
                        margin-bottom: 40px !important;
                    }
                    .invoice-print-container .logo-area {
                        display: flex !important;
                        align-items: center !important;
                        gap: 15px !important;
                    }
                    .invoice-print-container .logo-box {
                        width: 50px !important;
                        height: 50px !important;
                        background-color: #2563eb !important;
                        color: white !important;
                        border-radius: 14px !important;
                        display: flex !important;
                        align-items: center !important;
                        justify-content: center !important;
                    }
                    .invoice-print-container .company-name {
                        font-size: 26px !important;
                        font-weight: 900 !important;
                        text-transform: uppercase !important;
                    }
                    .invoice-print-container .billing-grid {
                        display: grid !important;
                        grid-template-columns: 1fr 1fr !important;
                        gap: 40px !important;
                        margin-bottom: 50px !important;
                    }
                    .invoice-print-container .label {
                        font-size: 11px !important;
                        font-weight: 800 !important;
                        color: #94a3b8 !important;
                        text-transform: uppercase !important;
                        letter-spacing: 1px !important;
                        margin-bottom: 8px !important;
                        display: block !important;
                    }
                    .invoice-print-container .val {
                        font-size: 16px !important;
                        font-weight: 700 !important;
                        color: #1e293b !important;
                    }
                    .invoice-print-container .sub {
                        font-size: 13px !important;
                        color: #64748b !important;
                    }
                    .invoice-print-container table {
                        width: 100% !important;
                        border-collapse: collapse !important;
                        margin-bottom: 40px !important;
                    }
                    .invoice-print-container th {
                        background-color: #f8fafc !important;
                        padding: 15px 20px !important;
                        color: #64748b !important;
                        font-size: 11px !important;
                        font-weight: 700 !important;
                        text-transform: uppercase !important;
                        text-align: left !important;
                        border-bottom: 1px solid #e2e8f0 !important;
                    }
                    .invoice-print-container td {
                        padding: 25px 20px !important;
                        border-bottom: 1px solid #f1f5f9 !important;
                    }
                    .invoice-print-container .passenger-pill {
                        padding: 4px 10px !important;
                        background-color: #f1f5f9 !important;
                        color: #475569 !important;
                        border-radius: 6px !important;
                        font-size: 12px !important;
                        font-weight: 600 !important;
                        display: inline-block !important;
                        margin-right: 6px !important;
                    }
                    .invoice-print-container .total-wrapper {
                        display: flex !important;
                        justify-content: flex-end !important;
                    }
                    .invoice-print-container .total-card {
                        width: 320px !important;
                        background-color: #0f172a !important;
                        color: white !important;
                        padding: 30px !important;
                        border-radius: 24px !important;
                    }
                    .invoice-print-container .total-row {
                        display: flex !important;
                        justify-content: space-between !important;
                        margin-bottom: 10px !important;
                    }
                    .invoice-print-container .grand-total-val {
                        font-size: 28px !important;
                        font-weight: 900 !important;
                        border-top: 1px solid rgba(255,255,255,0.1) !important;
                        padding-top: 15px !important;
                        margin-top: 10px !important;
                    }
                    .invoice-print-container .badge {
                        padding: 5px 12px !important;
                        border-radius: 99px !important;
                        font-size: 11px !important;
                        font-weight: 800 !important;
                        display: inline-block !important;
                    }
                    .invoice-print-container .badge-paid { background-color: #d1fae5 !important; color: #065f46 !important; }
                    .invoice-print-container .badge-partial { background-color: #fef3c7 !important; color: #92400e !important; }
                    .invoice-print-container .badge-due { background-color: #fee2e2 !important; color: #b91c1c !important; }
                `}</style>
                
                <div className="premium-header">
                    <div className="logo-area">
                        <div className="logo-box">
                            <Plane size={24} />
                        </div>
                        <span className="company-name">TravelCMS</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p className="val" style={{ color: '#2563eb', fontSize: '20px' }}>#{booking.pnr}</p>
                        <p className="sub">{format(new Date(booking.createdAt), 'MMMM dd, yyyy')}</p>
                    </div>
                </div>

                <div className="billing-grid">
                    <div>
                        <span className="label">Billed To</span>
                        <p className="val">{booking.customer.name}</p>
                        <p className="sub">{booking.customer.phone}</p>
                        <p className="sub" style={{ marginTop: '4px' }}>{booking.customer.address || 'N/A'}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <span className="label">Journey Details</span>
                        <p className="val">{booking.route.from} → {booking.route.to}</p>
                        <p className="sub">Mode: {booking.mode} | Class: {booking.class}</p>
                        <div className={`badge ${
                            paymentStatus === 'Paid' ? 'badge-paid' : 
                            (paymentStatus === 'Partial' ? 'badge-partial' : 'badge-due')
                        }`}>
                            {paymentStatus === 'Partial' ? 'Deposit Paid' : `${paymentStatus} Payment`}
                        </div>
                    </div>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Service Description & Passengers</th>
                            <th style={{ textAlign: 'right' }}>Travel Date</th>
                            <th style={{ textAlign: 'right' }}>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p style={{ fontWeight: 800, fontSize: '15px', marginBottom: '10px', color: '#0f172a' }}>Tour Package / Ticket Booking</p>
                                <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                                    {passengers.map((p, idx) => (
                                        <span key={idx} className="passenger-pill">
                                            {p.name}
                                        </span>
                                    ))}
                                </div>
                            </td>
                            <td style={{ textAlign: 'right', fontWeight: 600, color: '#475569' }}>
                                {format(new Date(booking.dateOfJourney), 'MMM dd, yyyy')}
                            </td>
                            <td style={{ textAlign: 'right', fontWeight: 800, fontSize: '18px', color: '#0f172a' }}>
                                ₹{booking.totalAmount.toLocaleString()}
                            </td>
                        </tr>
                    </tbody>
                </table>

                <div className="total-wrapper">
                    <div className="total-card">
                        <div className="total-row">
                            <span style={{ opacity: 0.8, fontSize: '13px' }}>Sub Total</span>
                            <span style={{ fontWeight: 700 }}>₹{booking.totalAmount.toLocaleString()}</span>
                        </div>
                        <div className="total-row">
                            <span style={{ opacity: 0.8, fontSize: '13px' }}>Advance Paid</span>
                            <span style={{ fontWeight: 700, color: '#4ade80' }}>- ₹{booking.advancePaid.toLocaleString()}</span>
                        </div>
                        <div className="total-row grand-total-val">
                            <span>{remainingDue <= 0 ? 'TOTAL PAID' : 'BALANCE DUE'}</span>
                            <span>₹{remainingDue.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '80px', paddingTop: '30px', borderTop: '2px dashed #e2e8f0', textAlign: 'center' }}>
                    <p style={{ fontWeight: 800, marginBottom: '6px', color: '#1e293b', fontSize: '14px' }}>Thank you for your business!</p>
                    <p style={{ color: '#94a3b8', fontSize: '11px' }}>This is a computer generated document and does not require a signature.</p>
                    <p style={{ marginTop: '12px', color: '#64748b', fontWeight: 500, fontSize: '11px' }}>
                        123 Travel Street, Suite 500, City Name, State 56789. | Support: +91 9876543210
                    </p>
                </div>
            </div>
        </div>
    );
});

export default InvoiceTemplate;
