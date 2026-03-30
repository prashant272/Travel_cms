import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
    ArrowLeft, 
    ArrowRight,
    Share2, 
    Download, 
    Plus, 
    Edit3, 
    Trash2, 
    CreditCard, 
    UserPlus,
    CheckCircle2,
    Calendar,
    MapPin,
    Plane,
    TrendingUp,
    MessageCircle,
    Loader2,
    Users
} from 'lucide-react';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import InvoiceTemplate from '../components/InvoiceTemplate';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Booking360 = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [paymentForm, setPaymentForm] = useState({ amount: '', method: 'Cash', type: 'Advance' });
    const [editForm, setEditForm] = useState({ status: '', class: '', mode: '' });
    const invoiceRef = useRef();

    const navigate = useNavigate();

    const fetchBooking = async () => {
        try {
            const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/bookings/${id}`);
            setData(data);
            setEditForm({ 
                status: data.booking.status, 
                class: data.booking.class, 
                mode: data.booking.mode 
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooking();
    }, [id]);

    const handleDownloadInvoice = async () => {
        try {
            console.log("Generating Invoice...");
            const element = invoiceRef.current;
            if (!element) throw new Error("Invoice element not found");
            
            const canvas = await html2canvas(element, { 
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: "#ffffff",
                onclone: (clonedDoc) => {
                    const safeStyle = clonedDoc.createElement('style');
                    safeStyle.innerHTML = `
                        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
                        
                        .invoice-print-container {
                            font-family: 'Inter', system-ui, sans-serif !important;
                            color: #1e293b !important;
                            background-color: #ffffff !important;
                            padding: 60px !important;
                            line-height: 1.5 !important;
                        }
                        
                        .invoice-print-container * {
                            box-sizing: border-box !important;
                            border-color: #e2e8f0 !important;
                            font-family: 'Inter', sans-serif !important;
                        }

                        .invoice-print-container .flex { display: flex !important; }
                        .invoice-print-container .justify-between { justify-content: space-between !important; }
                        .invoice-print-container .items-center { align-items: center !important; }
                        .invoice-print-container .gap-3 { gap: 12px !important; }
                        .invoice-print-container .mb-8 { margin-bottom: 32px !important; }
                        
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
                            font-size: 24px !important;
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
                            color: #0f172a !important;
                            text-transform: uppercase !important;
                            letter-spacing: -0.5px !important;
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
                            vertical-align: middle !important;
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
                            margin-bottom: 6px !important;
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
                            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1) !important;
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
                            color: #ffffff !important;
                        }

                        .invoice-print-container .footer {
                            margin-top: 80px !important;
                            padding-top: 30px !important;
                            border-top: 2px dashed #e2e8f0 !important;
                            text-align: center !important;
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
                    `;
                    clonedDoc.head.appendChild(safeStyle);
                }
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Invoice_${data.booking.pnr}.pdf`);
            console.log("Download success!");
        } catch (err) {
            console.error("PDF Error:", err);
            alert("Error generating invoice. Please check the console for details.");
        }
    };

    const handleWhatsApp = () => {
        const text = `Hello ${data.booking.customer.name}, your booking ${data.booking.pnr} for ${data.booking.route.from} to ${data.booking.route.to} on ${format(new Date(data.booking.dateOfJourney), 'MMM dd')} is confirmed. Total: ₹${data.booking.totalAmount}. Stay tuned!`;
        window.open(`https://wa.me/${data.booking.customer.phone}?text=${encodeURIComponent(text)}`, '_blank');
    };

    const handleAddPayment = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/bookings/${id}/payment`, paymentForm);
            setShowPaymentModal(false);
            setPaymentForm({ amount: '', method: 'Cash', type: 'Advance' });
            fetchBooking(); // Refresh data
        } catch (err) {
            alert('Failed to add payment');
        }
    };

    const handleUpdateBooking = async (e) => {
        e.preventDefault();
        try {
            await axios.patch(`${import.meta.env.VITE_API_URL}/bookings/${id}`, editForm);
            setShowEditModal(false);
            fetchBooking();
        } catch (err) {
            alert('Failed to update booking');
        }
    };

    const handleCancelBooking = async () => {
        if (window.confirm('Are you sure you want to cancel and DELETE this booking? This cannot be undone.')) {
            try {
                await axios.delete(`${import.meta.env.VITE_API_URL}/bookings/${id}`);
                navigate('/bookings');
            } catch (err) {
                alert('Failed to delete booking');
            }
        }
    };

    if (loading) return (
        <div className="h-full flex items-center justify-center">
            <Loader2 className="animate-spin text-primary-500" size={40} />
        </div>
    );

    const { booking, passengers, payments } = data;
    const remainingDue = booking.totalAmount - booking.advancePaid;
    const paymentStatus = remainingDue <= 0 ? 'Paid' : (booking.advancePaid > 0 ? 'Balance Pending' : 'Due');

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* Header / Navigation */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Link to="/bookings" className="p-2 bg-white shadow-sm border border-slate-100 rounded-full transition-all text-slate-400 hover:text-slate-600">
                        <ArrowLeft size={18} />
                    </Link>
                    <div>
                        <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                            Booking <span className="text-primary-600">#{booking.pnr}</span>
                        </h1>
                        <p className="text-[10px] md:text-sm text-slate-500 font-medium uppercase tracking-widest">Digital PNR Record</p>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                    <button onClick={handleWhatsApp} className="btn-secondary text-emerald-600 hover:bg-emerald-50 border-emerald-100 flex items-center justify-center gap-2 py-2.5">
                        <MessageCircle size={18} /> WhatsApp
                    </button>
                    <button onClick={handleDownloadInvoice} className="btn-primary flex items-center justify-center gap-2 py-2.5 shadow-lg shadow-primary-100">
                        <Download size={18} /> Download Invoice
                    </button>
                </div>
            </div>

            {/* Top Section: Booking Summary Card */}
            <div className="card grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-6 gap-x-4 items-start md:items-center !p-5 md:!p-8">
                <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer</p>
                    <p className="font-bold text-slate-900 border-l-2 border-primary-500 pl-2">{booking.customer.name}</p>
                    <p className="text-[10px] text-slate-500 pl-2">{booking.customer.phone}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mode & Class</p>
                    <div className="flex flex-col gap-1 items-start">
                        <span className="p-1 px-2 bg-primary-50 rounded text-[10px] font-black text-primary-600 uppercase tracking-tighter">{booking.mode}</span>
                        <span className="text-xs font-bold text-slate-700">{booking.class}</span>
                    </div>
                </div>
                <div className="space-y-1 col-span-2 md:col-span-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Route</p>
                    <div className="flex items-center gap-2 text-xs font-black text-slate-900">
                        <span className="text-rose-500">{booking.route.from}</span>
                        <ArrowRight size={12} className="text-slate-300" />
                        <span className="text-primary-600">{booking.route.to}</span>
                    </div>
                </div>
                <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Journey</p>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                        <Calendar size={14} className="text-primary-500" /> 
                        {format(new Date(booking.dateOfJourney), 'MMM dd, yyyy')}
                    </div>
                </div>
                <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</p>
                    <span className={cn(
                        "px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter inline-flex items-center gap-1",
                        booking.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                    )}>
                        <CheckCircle2 size={12} /> {booking.status}
                    </span>
                </div>
                <div className="md:text-right space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Value</p>
                    <p className="text-xl font-black text-slate-900">₹{booking.totalAmount.toLocaleString()}</p>
                </div>
            </div>

            {/* Main Layout: 2 Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* LEFT SIDE: Passenger Table */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="card">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold flex items-center gap-2">
                                <Users size={20} className="text-primary-600" /> Passengers ({passengers.length})
                            </h3>
                            <button className="text-primary-600 text-sm font-bold flex items-center gap-1 hover:underline">
                                <UserPlus size={16} /> Add New
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-slate-100">
                                        <th className="pb-4 font-semibold text-slate-400 text-sm">SL</th>
                                        <th className="pb-4 font-semibold text-slate-400 text-sm">Passenger Name</th>
                                        <th className="pb-4 font-semibold text-slate-400 text-sm">Gender/Age</th>
                                        <th className="pb-4 font-semibold text-slate-400 text-sm">Seat Preference</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {passengers.map((p, idx) => (
                                        <tr key={p._id} className="hover:bg-slate-50 transition-colors">
                                            <td className="py-4 text-slate-400 text-sm">{idx + 1}</td>
                                            <td className="py-4 font-bold text-slate-900">{p.name}</td>
                                            <td className="py-4 text-sm text-slate-600">{p.gender} / {p.age} Yrs</td>
                                            <td className="py-4">
                                                <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-semibold">
                                                    {p.seatPreference || 'No Pref'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="card">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <TrendingUp size={20} className="text-primary-600" /> Payment History
                        </h3>
                        <div className="space-y-4">
                            {payments.map((pmt) => (
                                <div key={pmt._id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-emerald-600 border border-slate-100">
                                            <CheckCircle2 size={18} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800">₹{pmt.amount.toLocaleString()}</p>
                                            <p className="text-xs text-slate-500">{pmt.type === 'Partial' ? 'Advance' : pmt.type} via {pmt.method}</p>
                                        </div>
                                    </div>
                                    <p className="text-xs font-semibold text-slate-400">{format(new Date(pmt.paymentDate), 'MMM dd, hh:mm a')}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE: Payment Summary & Quick Actions */}
                <div className="space-y-6">
                    <div className="card bg-slate-900 text-white border-0 shadow-2xl overflow-hidden relative">
                        <div className="z-10 relative">
                            <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-widest mb-4">Payment Summary</h3>
                            <div className="space-y-6">
                                <div>
                                    <p className="text-slate-400 text-xs">Total Amount</p>
                                    <h4 className="text-3xl font-black">₹{booking.totalAmount.toLocaleString()}</h4>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-emerald-400 text-xs font-medium">Advance Paid</p>
                                        <p className="text-xl font-bold">₹{booking.advancePaid.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-rose-400 text-xs font-medium">Remaining Due</p>
                                        <p className="text-xl font-bold">₹{remainingDue.toLocaleString()}</p>
                                    </div>
                                </div>
                                <div className={cn(
                                    "p-3 rounded-xl flex items-center justify-center gap-2 font-black uppercase text-xs tracking-tighter",
                                    paymentStatus === 'Paid' ? 'bg-emerald-500/20 text-emerald-400' : 
                                    (paymentStatus === 'Balance Pending' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400')
                                )}>
                                    <CreditCard size={14} /> {paymentStatus}
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    </div>

                    <div className="card">
                        <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Quick Actions</h3>
                        <div className="grid grid-cols-1 gap-3">
                            <button onClick={() => setShowEditModal(true)} className="btn-secondary w-full flex items-center gap-3 text-sm justify-start">
                                <Edit3 size={16} className="text-primary-600" /> Edit Details
                            </button>
                            <button onClick={() => setShowPaymentModal(true)} className="btn-secondary w-full flex items-center gap-3 text-sm justify-start">
                                <Plus size={16} className="text-primary-600" /> Add Payment
                            </button>
                            <button onClick={handleCancelBooking} className="btn-secondary w-full flex items-center gap-3 text-sm justify-start text-rose-600 hover:bg-rose-50 border-rose-100">
                                <Trash2 size={16} /> Cancel Booking
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {/* Modals & Invoice Template */}
            <InvoiceTemplate 
                ref={invoiceRef} 
                booking={booking} 
                passengers={passengers} 
                payments={payments} 
            />

            {showPaymentModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-md p-8 animate-in zoom-in-95 duration-200">
                        <h2 className="text-2xl font-bold mb-6">Add New Payment</h2>
                        <form onSubmit={handleAddPayment} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Amount (₹)</label>
                                <input 
                                    type="number" required className="input-field" autoFocus
                                    value={paymentForm.amount}
                                    onChange={(e) => setPaymentForm({...paymentForm, amount: e.target.value})}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Payment Method</label>
                                <select className="input-field" value={paymentForm.method} onChange={(e) => setPaymentForm({...paymentForm, method: e.target.value})}>
                                    <option>Cash</option>
                                    <option>UPI</option>
                                    <option>Bank Transfer</option>
                                    <option>Card</option>
                                </select>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setShowPaymentModal(false)} className="btn-secondary flex-1">Cancel</button>
                                <button type="submit" className="btn-primary flex-1">Save Payment</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-md p-8 animate-in zoom-in-95 duration-200">
                        <h2 className="text-2xl font-bold mb-6">Edit Booking Info</h2>
                        <form onSubmit={handleUpdateBooking} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Status</label>
                                <select className="input-field" value={editForm.status} onChange={(e) => setEditForm({...editForm, status: e.target.value})}>
                                    <option>Confirmed</option>
                                    <option>Pending</option>
                                    <option>Hold</option>
                                    <option>Cancelled</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Class / Seat Class</label>
                                <input 
                                    type="text" className="input-field" 
                                    value={editForm.class}
                                    onChange={(e) => setEditForm({...editForm, class: e.target.value})}
                                />
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setShowEditModal(false)} className="btn-secondary flex-1">Cancel</button>
                                <button type="submit" className="btn-primary flex-1">Update Info</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Booking360;
