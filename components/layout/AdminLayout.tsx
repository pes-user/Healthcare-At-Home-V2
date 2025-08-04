
import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const AdminLayout: React.FC = () => {
    const { logout } = useAuth();
    
    const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
      `flex items-center px-4 py-2 mt-2 text-gray-100 transition-colors duration-200 transform rounded-md hover:bg-gray-700 ${isActive ? 'bg-gray-700' : ''}`;

    return (
        <div className="flex h-screen bg-gray-100">
            <div className="hidden md:flex flex-col w-64 bg-gray-800">
                <div className="flex items-center justify-center h-16 bg-gray-900">
                    <Link to="/"><span className="text-white font-bold uppercase">HealthPoint Admin</span></Link>
                </div>
                <div className="flex flex-col flex-1 overflow-y-auto">
                    <nav className="flex-1 px-2 py-4 bg-gray-800">
                        <NavLink to="/admin/dashboard" className={navLinkClasses}>Dashboard</NavLink>
                        <NavLink to="/admin/bookings" className={navLinkClasses}>Bookings</NavLink>
                        <NavLink to="/admin/providers" className={navLinkClasses}>Providers</NavLink>
                        <NavLink to="/admin/applications" className={navLinkClasses}>Applications</NavLink>
                        <button onClick={logout} className="w-full text-left flex items-center px-4 py-2 mt-5 text-gray-100 transition-colors duration-200 transform rounded-md hover:bg-gray-700">
                            Logout
                        </button>
                    </nav>
                </div>
            </div>

            <div className="flex flex-col flex-1 overflow-y-auto">
                <div className="p-4 md:p-8 w-full">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;
