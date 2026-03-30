import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
    User, 
    Phone, 
    Mail, 
    MapPin, 
    Plane, 
    Calendar, 
    Users as UsersIcon, 
    CheckCircle2, 
    Loader2,
    ArrowRight,
    Search,
    Plus
} from 'lucide-react';

const NewBooking = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1);

    // Form State
    const [customerData, setCustomerData] = useState({
        name: '',
        phone: '',
        email: '',
        address: ''
    });
    
    const [bookingData, setBookingData] = useState({
        pnr: '',
        mode: 'Air',
        from: '',
        to: '',
        dateOfJourney: '',
        className: 'Economy',
        totalAmount: '',
        advancePaid: '',
        passengers: [{ name: '', gender: 'Male', age: '', seatPreference: '' }]
    });

    const handleSearchCustomer = async () => {
        if (!customerData.phone) return;
        try {
            const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/customers/search?phone=${customerData.phone}`);
            if (data) {
                setCustomerData(data);
                setStep(2);
            } else {
                setStep(1.5);
            }
        } catch (err) {
            setStep(1.5); // Fallback
        }
    };

    const handleAddPassenger = () => {
        setBookingData(prev => ({
            ...prev,
            passengers: [...prev.passengers, { name: '', gender: 'Male', age: '', seatPreference: '' }]
        }));
    };

    const handlePassengerChange = (index, field, value) => {
        const updated = [...bookingData.passengers];
        updated[index][field] = value;
        setBookingData(prev => ({ ...prev, passengers: updated }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            // 1. Ensure customer exists/created
            let customerId = customerData._id;
            if (!customerId) {
                const { data: newCust } = await axios.post(`${import.meta.env.VITE_API_URL}/customers`, customerData);
                customerId = newCust._id;
            }

            // 2. Filter valid passengers (must have a name)
            const validPassengers = bookingData.passengers.filter(p => p.name.trim() !== '');
            if (validPassengers.length === 0) {
                throw new Error('Please add at least one passenger with a name.');
            }

            // 3. Create booking
            const finalData = { ...bookingData, customerId, passengers: validPassengers };
            const { data: booking } = await axios.post(`${import.meta.env.VITE_API_URL}/bookings`, finalData);
            
            navigate(`/bookings/${booking._id}`);
        } catch (err) {
            console.error(err);
            const msg = err.response?.data?.message || 'Failed to create booking';
            alert(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-2xl font-bold">Create New Booking</h1>
                <p className="text-slate-500">Follow the steps to digitize a new travel record.</p>
            </div>

            {/* Stepper */}
            <div className="flex items-center justify-between px-2 md:px-4 max-w-xs md:max-w-md mx-auto">
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center gap-2 flex-1 relative">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 z-10 transition-colors ${
                            step >= s ? 'bg-primary-600 text-white' : 'bg-slate-200 text-slate-500'
                        }`}>
                            {step > s ? <CheckCircle2 size={16} /> : s}
                        </div>
                        {s < 3 && (
                            <div className="flex-1 h-1 absolute left-4 w-full -z-0">
                                <div className={`h-full transition-all duration-500 ${step > s ? 'bg-primary-600' : 'bg-slate-200'}`}></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="card !p-4 md:!p-8">
                {/* Step 1: Customer Search/Info */}
                {step === 1 && (
                    <div className="space-y-6">
                        <div className="bg-primary-50 p-4 md:p-6 rounded-2xl border border-primary-100 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="text-center md:text-left">
                                <h3 className="font-bold text-primary-900">Existing Customer?</h3>
                                <p className="text-sm text-primary-600">Quick search by phone number.</p>
                            </div>
                            <div className="flex gap-2 w-full md:w-auto">
                                <input 
                                    type="text" 
                                    className="input-field flex-1 md:max-w-[180px]" 
                                    placeholder="9876543210"
                                    value={customerData.phone}
                                    onChange={(e) => setCustomerData(prev => ({ ...prev, phone: e.target.value }))}
                                />
                                <button onClick={handleSearchCustomer} className="btn-primary shrink-0">
                                    <Search size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="text-center py-6 md:py-10 text-slate-400">
                            <p className="text-sm">Or manually enter details below</p>
                            <button onClick={() => setStep(1.5)} className="text-primary-600 font-bold mt-2 hover:underline">Add New Customer</button>
                        </div>
                    </div>
                )}

                {/* Step 1.5/2: Customer Info Form */}
                <div className={(step === 1.5 || step === 2) ? "block" : "hidden"}>
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <User size={20} className="text-primary-600" /> Customer Info
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                                <input 
                                    type="text" 
                                    className="input-field" 
                                    value={customerData.name}
                                    onChange={(e) => setCustomerData(prev => ({ ...prev, name: e.target.value }))}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase">Phone</label>
                                <input type="text" className="input-field" value={customerData.phone} disabled={step === 2} readOnly={step === 2} onChange={(e) => setCustomerData(prev => ({ ...prev, phone: e.target.value }))} />
                            </div>
                            <div className="space-y-1.5 sm:col-span-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Email</label>
                                <input type="email" className="input-field" value={customerData.email} onChange={(e) => setCustomerData(prev => ({ ...prev, email: e.target.value }))} />
                            </div>
                            <div className="space-y-1.5 sm:col-span-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Address</label>
                                <input type="text" className="input-field" value={customerData.address} onChange={(e) => setCustomerData(prev => ({ ...prev, address: e.target.value }))} />
                            </div>
                        </div>
                        <div className="flex justify-end pt-4">
                            <button onClick={() => setStep(2)} className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
                                Next Step <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Step 2: Journey Details */}
                {step === 2 && (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <Plane size={20} className="text-primary-600" /> Journey Info
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase">Mode</label>
                                <select className="input-field" value={bookingData.mode} onChange={(e) => setBookingData(prev => ({ ...prev, mode: e.target.value }))}>
                                    <option>Air</option><option>Rail</option><option>Car</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-primary-600 uppercase">PNR (Manual)</label>
                                <input type="text" className="input-field border-primary-100 bg-primary-50/20" value={bookingData.pnr} onChange={(e) => setBookingData(prev => ({ ...prev, pnr: e.target.value.toUpperCase() }))}/>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase">Class</label>
                                <input type="text" className="input-field" placeholder="Economy/3A" value={bookingData.className} onChange={(e) => setBookingData(prev => ({ ...prev, className: e.target.value }))}/>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase">From</label>
                                <input type="text" className="input-field" value={bookingData.from} onChange={(e) => setBookingData(prev => ({ ...prev, from: e.target.value }))}/>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase">To</label>
                                <input type="text" className="input-field" value={bookingData.to} onChange={(e) => setBookingData(prev => ({ ...prev, to: e.target.value }))}/>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase">Date</label>
                                <input type="date" className="input-field" value={bookingData.dateOfJourney} onChange={(e) => setBookingData(prev => ({ ...prev, dateOfJourney: e.target.value }))}/>
                            </div>
                        </div>
                        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                            <button onClick={() => setStep(1)} className="btn-secondary flex-1 order-2 sm:order-1">Back</button>
                            <button onClick={() => setStep(3)} className="btn-primary flex-[2] flex items-center justify-center gap-2 order-1 sm:order-2">
                                Passengers <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 3: Passengers & Payment */}
                {step === 3 && (
                    <div className="space-y-8 animate-in fade-in duration-300">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold flex items-center gap-2 text-slate-900">
                                    <UsersIcon size={20} className="text-primary-600" /> Passengers
                                </h3>
                                <button onClick={handleAddPassenger} className="text-primary-600 font-black text-xs uppercase tracking-widest flex items-center gap-1.5 bg-primary-50 px-3 py-1.5 rounded-lg hover:bg-primary-100 transition-colors">
                                    <Plus size={14} /> Add One
                                </button>
                            </div>
                            <div className="space-y-3">
                                {bookingData.passengers.map((p, i) => (
                                    <div key={i} className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                                        <div className="col-span-2 md:col-span-1 space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Name</label>
                                            <input type="text" className="input-field bg-white !py-1.5" placeholder="Full Name" value={p.name} onChange={(e) => handlePassengerChange(i, 'name', e.target.value)} />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gender</label>
                                            <select className="input-field bg-white !py-1.5" value={p.gender} onChange={(e) => handlePassengerChange(i, 'gender', e.target.value)}>
                                                <option>Male</option><option>Female</option>
                                            </select>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Age</label>
                                            <input type="number" className="input-field bg-white !py-1.5" placeholder="Age" value={p.age} onChange={(e) => handlePassengerChange(i, 'age', e.target.value)} />
                                        </div>
                                        <div className="col-span-2 md:col-span-1 space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Preference</label>
                                            <input type="text" className="input-field bg-white !py-1.5" placeholder="Seat" value={p.seatPreference} onChange={(e) => handlePassengerChange(i, 'seatPreference', e.target.value)} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="pt-8 border-t border-slate-100">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <CheckCircle2 size={20} className="text-emerald-600" /> Final Checkout
                            </h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Quotation Amount (₹)</label>
                                        <input type="number" className="input-field text-xl font-black !py-3" value={bookingData.totalAmount} onChange={(e) => setBookingData(prev => ({ ...prev, totalAmount: e.target.value }))} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Initial Advance Paid (₹)</label>
                                        <input type="number" className="input-field text-emerald-600 text-xl font-black !py-3" value={bookingData.advancePaid} onChange={(e) => setBookingData(prev => ({ ...prev, advancePaid: e.target.value }))} />
                                    </div>
                                </div>
                                <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden h-full flex flex-col justify-center min-h-[140px]">
                                    <div className="relative z-10">
                                        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Remaining Balance</p>
                                        <h4 className="text-4xl font-black mt-1">₹{(bookingData.totalAmount - bookingData.advancePaid).toLocaleString()}</h4>
                                    </div>
                                    <div className="absolute top-0 right-0 p-8 opacity-10 -rotate-12 translate-x-4 -translate-y-4">
                                        <Plane size={80} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button onClick={() => setStep(2)} className="btn-secondary flex-1 order-2 sm:order-1">Back</button>
                            <button 
                                onClick={handleSubmit} 
                                disabled={loading}
                                className="btn-primary py-4 text-lg font-black flex items-center justify-center gap-2 flex-[2] order-1 sm:order-2 shadow-xl shadow-primary-100"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : 'Confirm Booking'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewBooking;
