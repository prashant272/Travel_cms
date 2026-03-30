import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { 
    Search, 
    Filter, 
    Download, 
    Plus, 
    MoreVertical, 
    Eye,
    ArrowRight,
    Loader2,
    CreditCard
} from 'lucide-react';
import { format } from 'date-fns';

const BookingList = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [paymentFilter, setPaymentFilter] = useState('All');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/bookings`);
                setBookings(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const filteredBookings = bookings.filter(b => {
        const matchesSearch = 
            b.pnr.toLowerCase().includes(searchTerm.toLowerCase()) || 
            b.customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.customer?.phone.includes(searchTerm);
        
        const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
        
        const due = b.totalAmount - b.advancePaid;
        const matchesPayment = 
            paymentFilter === 'All' ? true :
            paymentFilter === 'Due Only' ? due > 0 :
            paymentFilter === 'Paid Full' ? due <= 0 : true;
        
        return matchesSearch && matchesStatus && matchesPayment;
    });

    const handleExport = () => {
        const headers = ['PNR', 'Customer', 'Phone', 'From', 'To', 'Date', 'Total', 'Paid', 'Due', 'Status'];
        const rows = filteredBookings.map(b => [
            b.pnr,
            `"${b.customer?.name}"`,
            b.customer?.phone,
            `"${b.route.from}"`,
            `"${b.route.to}"`,
            new Date(b.dateOfJourney).toLocaleDateString(),
            b.totalAmount,
            b.advancePaid,
            b.totalAmount - b.advancePaid,
            b.status
        ]);
        
        const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `Bookings_Report_${new Date().toLocaleDateString()}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (loading) return (
        <div className="h-full flex items-center justify-center">
            <Loader2 className="animate-spin text-primary-500" size={40} />
        </div>
    );

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900">Bookings</h1>
                    <p className="text-sm text-slate-500">Manage and filter your travel bookings.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                    <button onClick={handleExport} className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2 py-2 px-4">
                        <Download size={18} /> Export
                    </button>
                    <Link to="/bookings/new" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 py-2 px-4 shadow-lg shadow-primary-100">
                        <Plus size={18} /> New Booking
                    </Link>
                </div>
            </div>

            <div className="card !p-4 md:!p-6">
                <div className="flex flex-col lg:flex-row gap-4 mb-6">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search PNR, Name..." 
                            className="input-field pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row items-stretch gap-3">
                        <div className="flex items-center gap-2 flex-1 relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <select 
                                className="input-field pl-10 py-2 text-sm appearance-none bg-slate-50"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="All">All Status</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Pending">Pending</option>
                                <option value="Hold">Hold</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>
                        <div className="flex items-center gap-2 flex-1 relative">
                            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <select 
                                className="input-field pl-10 py-2 text-sm appearance-none bg-slate-50"
                                value={paymentFilter}
                                onChange={(e) => setPaymentFilter(e.target.value)}
                            >
                                <option value="All">All Payments</option>
                                <option value="Due Only">Due Only</option>
                                <option value="Paid Full">Paid Full</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto custom-scrollbar pb-2">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="pb-4 font-semibold text-slate-500 text-sm">PNR</th>
                                <th className="pb-4 font-semibold text-slate-500 text-sm">Customer</th>
                                <th className="pb-4 font-semibold text-slate-500 text-sm">Journey</th>
                                <th className="pb-4 font-semibold text-slate-500 text-sm">Date</th>
                                <th className="pb-4 font-semibold text-slate-500 text-sm">Finances</th>
                                <th className="pb-4 font-semibold text-slate-500 text-sm">Status</th>
                                <th className="pb-4 font-semibold text-slate-500 text-sm text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredBookings.map((b) => {
                                const due = b.totalAmount - b.advancePaid;
                                return (
                                    <tr key={b._id} className="group hover:bg-slate-50 transition-colors">
                                        <td className="py-4 font-bold text-primary-600 uppercase">{b.pnr}</td>
                                        <td className="py-4 text-sm">
                                            <p className="font-bold text-slate-900">{b.customer?.name}</p>
                                            <p className="text-slate-500 font-medium">{b.customer?.phone}</p>
                                        </td>
                                        <td className="py-4">
                                            <p className="text-sm font-bold">{b.route.from} → {b.route.to}</p>
                                            <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded font-black text-slate-500 uppercase tracking-tighter">{b.mode}</span>
                                        </td>
                                        <td className="py-4 text-sm text-slate-600 font-medium">
                                            {format(new Date(b.dateOfJourney), 'MMM dd, yyyy')}
                                        </td>
                                        <td className="py-4 text-sm whitespace-nowrap">
                                            <div className="flex flex-col">
                                                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total: ₹{b.totalAmount.toLocaleString()}</span>
                                                <span className="text-emerald-600 font-bold">Paid: ₹{b.advancePaid.toLocaleString()}</span>
                                                {due > 0 ? (
                                                    <span className="text-rose-500 font-black">Due: ₹{due.toLocaleString()}</span>
                                                ) : (
                                                    <span className="text-emerald-500 font-black text-[10px] uppercase">Paid Full</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold inline-block ${
                                                b.status === 'Confirmed' ? 'badge-success' : 
                                                (b.status === 'Cancelled' ? 'bg-rose-100 text-rose-700' : 'badge-warning')
                                            }`}>
                                                {b.status}
                                            </span>
                                        </td>
                                        <td className="py-4 text-right">
                                            <Link to={`/bookings/${b._id}`} className="p-2 hover:bg-primary-50 text-slate-400 hover:text-primary-600 rounded-lg inline-block transition-all shadow-sm hover:shadow-md border border-transparent hover:border-primary-100">
                                                <Eye size={18} />
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {filteredBookings.length === 0 && (
                    <div className="text-center py-24">
                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-6 shadow-inner">
                            <Search size={36} />
                        </div>
                        <h3 className="text-xl font-black text-slate-900">No bookings matching filters</h3>
                        <p className="text-slate-500 max-w-xs mx-auto">Try changing your search term or status filter to find what you're looking for.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingList;
