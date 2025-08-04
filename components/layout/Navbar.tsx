
import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';
import { Role } from '../../types';

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  const getDashboardLink = () => {
    if (!user) return "/";
    switch(user.role) {
      case Role.ADMIN: return "/admin/dashboard";
      case Role.DOCTOR:
      case Role.NURSE:
        return "/dashboard/provider";
      case Role.PATIENT:
        return "/dashboard/patient";
      default:
        return "/";
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-primary-dark">
            HealthPoint
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={({isActive}) => isActive ? "text-primary-dark font-semibold" : "text-gray-600 hover:text-primary-dark"}>Home</NavLink>
            <NavLink to="/providers" className={({isActive}) => isActive ? "text-primary-dark font-semibold" : "text-gray-600 hover:text-primary-dark"}>Providers</NavLink>
            <NavLink to="/careers" className={({isActive}) => isActive ? "text-primary-dark font-semibold" : "text-gray-600 hover:text-primary-dark"}>Careers</NavLink>
            <NavLink to="/about" className={({isActive}) => isActive ? "text-primary-dark font-semibold" : "text-gray-600 hover:text-primary-dark"}>About</NavLink>
            <NavLink to="/contact" className={({isActive}) => isActive ? "text-primary-dark font-semibold" : "text-gray-600 hover:text-primary-dark"}>Contact</NavLink>
          </div>
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <NavLink to={getDashboardLink()} className="font-semibold text-gray-700 hover:text-primary-dark">
                  Welcome, {user?.fullName.split(' ')[0]}
                </NavLink>
                <Button onClick={handleLogout} variant="secondary" size="sm">Logout</Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline" size="sm">Login</Button>
                </Link>
                <Link to="/signup">
                  <Button variant="primary" size="sm">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
