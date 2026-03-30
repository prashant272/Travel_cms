import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
    LayoutDashboard, 
    BookOpen, 
    Users, 
    LogOut, 
    Plane, 
    PlusCircle,
    Menu,
    X
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Sidebar = ({ isOpen, setIsOpen }) => {
    const { logout } = useAuth();
    const [collapsed, setCollapsed] = useState(false);
    const { pathname } = useLocation();

    // Close mobile sidebars on route change
    useEffect(() => {
        if (isOpen) setIsOpen(false);
    }, [pathname]);

    const navItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Bookings', path: '/bookings', icon: BookOpen },
        { name: 'New Booking', path: '/bookings/new', icon: PlusCircle },
        { name: 'Customers', path: '/customers', icon: Users },
    ];

    return (
        <aside className={cn(
            "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col z-50 h-full",
            // Mobile: Slide over
            "fixed inset-y-0 left-0 lg:relative",
            isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
            // Desktop: Toggle collapse
            collapsed ? "lg:w-20" : "lg:w-64",
            "w-64" // Base mobile width
        )}>
            <div className="p-6 flex items-center justify-between">
                <div className={cn("flex items-center gap-2", collapsed && "lg:hidden", !collapsed && "flex")}>
                    <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white shrink-0">
                        <Plane size={20} />
                    </div>
                    <span className="font-bold text-lg tracking-tight">TravelCMS</span>
                </div>
                
                {collapsed && (
                    <div className="hidden lg:flex w-8 h-8 bg-primary-600 rounded-lg items-center justify-center text-white mx-auto">
                        <Plane size={20} />
                    </div>
                )}

                {/* Close Button Mobile Only */}
                <button 
                    onClick={() => setIsOpen(false)}
                    className="lg:hidden p-2 text-slate-400 hover:text-slate-600"
                >
                    <X size={20} />
                </button>
            </div>

            <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto custom-scrollbar">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group whitespace-nowrap",
                            isActive 
                                ? "bg-primary-50 text-primary-600 font-semibold" 
                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        )}
                    >
                        <item.icon size={22} className="shrink-0" />
                        <span className={cn(collapsed ? "lg:opacity-0 lg:pointer-events-none" : "opacity-100")}>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-100">
                <button 
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-3 py-3 text-rose-500 hover:bg-rose-50 rounded-xl transition-all whitespace-nowrap"
                >
                    <LogOut size={22} className="shrink-0" />
                    <span className={cn(collapsed ? "lg:opacity-0 lg:pointer-events-none" : "opacity-100")}>Sign Out</span>
                </button>
            </div>
            
            {/* Collapse Toggle Desktop Only */}
            <button 
                onClick={() => setCollapsed(!collapsed)}
                className="hidden lg:flex absolute top-6 -right-3 w-6 h-6 bg-white border border-slate-200 rounded-full shadow-sm items-center justify-center text-slate-400 hover:text-slate-600 transition-all"
            >
                {collapsed ? <Menu size={12} /> : <X size={12} />}
            </button>
        </aside>
    );
};

export default Sidebar;
