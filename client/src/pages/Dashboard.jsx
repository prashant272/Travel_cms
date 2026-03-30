import { useEffect, useState } from 'react';
import axios from 'axios';
import { 
    TrendingUp, 
    Users, 
    BookCheck, 
    DollarSign, 
    ArrowRight,
    Loader2,
    Plane
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/dashboard/stats`);
                setStats(data);
            } catch (error) {
                console.error('Error fetching stats', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <div className="h-full flex items-center justify-center">
            <Loader2 className="animate-spin text-primary-500" size={40} />
        </div>
    );

    const cards = [
        { 
            title: 'Total Paid', 
            value: `₹${stats?.paidAmount?.toLocaleString() || 0}`, 
            icon: DollarSign, 
            color: 'text-emerald-600', 
            bg: 'bg-emerald-50',
            desc: "Total collection to date"
        },
        { 
            title: 'Due Amount', 
            value: `₹${stats?.dueAmount?.toLocaleString() || 0}`, 
            icon: DollarSign, 
            color: 'text-rose-600', 
            bg: 'bg-rose-50',
            desc: "Pending balance from bookings"
        },
        { 
            title: 'Total Business', 
            value: `₹${stats?.totalBusinessValue?.toLocaleString() || 0}`, 
            icon: Plane, 
            color: 'text-amber-600', 
            bg: 'bg-amber-50',
            desc: "Total value of all bookings"
        },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Financial Overview</h1>
                    <p className="text-slate-500">Welcome back! Here's your business at a glance.</p>
                </div>
                <div className="text-right">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Bookings</p>
                    <p className="text-2xl font-black text-slate-900">{stats?.totalBookings}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {cards.map((card, i) => (
                    <div key={i} className="card hover:border-primary-100 group transition-all hover:shadow-xl hover:-translate-y-1">
                        <div className="flex items-center justify-between pointer-events-none">
                            <div className={cn("p-2 md:p-3 rounded-xl md:rounded-2xl", card.bg, card.color)}>
                                <card.icon size={20} className="md:w-6 md:h-6" />
                            </div>
                            <span className="text-[9px] md:text-[10px] font-black text-slate-300 uppercase tracking-tighter">Live Stats</span>
                        </div>
                        <div className="mt-4 md:mt-5">
                            <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">{card.title}</p>
                            <h3 className="text-xl md:text-2xl font-black text-slate-900 mt-1 whitespace-nowrap">{card.value}</h3>
                            <p className="hidden md:block text-[10px] text-slate-400 mt-2 font-medium italic opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{card.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                <div className="lg:col-span-2 card overflow-hidden">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg md:text-xl font-bold">Recent Bookings</h2>
                        <Link to="/bookings" className="text-primary-600 text-sm font-semibold flex items-center gap-1 hover:underline">
                            View All <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className="overflow-x-auto -mx-6 px-6 custom-scrollbar pb-2">
                        <table className="w-full text-left min-w-[600px]">
                            <thead>
                                <tr className="border-b border-slate-100">
                                    <th className="pb-4 font-semibold text-slate-500 text-sm">PNR</th>
                                    <th className="pb-4 font-semibold text-slate-500 text-sm">Customer</th>
                                    <th className="pb-4 font-semibold text-slate-500 text-sm hidden sm:table-cell">Route</th>
                                    <th className="pb-4 font-semibold text-slate-500 text-sm">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {stats?.recentBookings?.map((booking) => (
                                    <tr key={booking._id} className="group hover:bg-slate-50 transition-colors">
                                        <td className="py-4">
                                            <Link to={`/bookings/${booking._id}`} className="font-bold text-primary-600 hover:text-primary-700 text-sm md:text-base">
                                                {booking.pnr}
                                            </Link>
                                        </td>
                                        <td className="py-4 font-medium text-sm md:text-base">{booking.customer?.name}</td>
                                        <td className="py-4 text-slate-500 text-xs md:text-sm hidden sm:table-cell">
                                            {booking.route.from} → {booking.route.to}
                                        </td>
                                        <td className="py-4">
                                            <span className={cn(
                                                "px-2 md:px-3 py-1 rounded-full text-[10px] md:text-xs font-semibold",
                                                booking.status === 'Confirmed' ? 'badge-success' : 'badge-warning'
                                            )}>
                                                {booking.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="card bg-slate-900 text-white flex flex-col justify-between overflow-hidden relative p-6 md:p-8">
                    <div className="z-10 relative">
                        <h2 className="text-xl font-bold mb-2">Quick Action</h2>
                        <p className="text-slate-400 text-sm mb-6 md:mb-8">Need to create a new booking fast? Use our optimized builder.</p>
                        <Link to="/bookings/new" className="w-full text-center md:w-auto bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg inline-block">
                            Create New Booking
                        </Link>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-600/20 rounded-full blur-3xl"></div>
                    <div className="absolute top-0 right-0 p-4 md:p-8 opacity-10">
                        <Plane size={80} className="md:w-[120px] md:h-[120px]" />
                    </div>
                </div>
            </div>
        </div>
    );
};

function cn(...inputs) {
    return inputs.filter(Boolean).join(' ');
}

export default Dashboard;
