import { useEffect, useState } from 'react';
import axios from 'axios';
import { 
    Users, 
    Search, 
    Mail, 
    Phone, 
    History,
    Loader2
} from 'lucide-react';

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/customers`);
                setCustomers(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchCustomers();
    }, []);

    const filtered = customers.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        c.phone.includes(searchTerm)
    );

    if (loading) return (
        <div className="h-full flex items-center justify-center">
            <Loader2 className="animate-spin text-primary-500" size={40} />
        </div>
    );

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
                <p className="text-slate-500">Search and view customer records and history.</p>
            </div>

            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search name or phone..." 
                    className="input-field pl-10 shadow-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((c) => (
                    <div key={c._id} className="card group hover:border-primary-200 transition-all border-l-4 border-l-primary-500">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-primary-600 font-black text-xl">
                                {c.name.charAt(0)}
                            </div>
                            <button className="text-slate-400 hover:text-primary-600 p-2 hover:bg-primary-50 rounded-xl transition-all">
                                <History size={18} />
                            </button>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">{c.name}</h3>
                        <div className="mt-4 space-y-2">
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Phone size={14} className="text-slate-400" /> {c.phone}
                            </div>
                            {c.email && (
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <Mail size={14} className="text-slate-400" /> {c.email}
                                </div>
                            )}
                        </div>
                        <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                            <div className="text-xs text-slate-400">
                                Member since {new Date(c.createdAt).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
                    <p className="text-slate-400">No customers found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default Customers;
