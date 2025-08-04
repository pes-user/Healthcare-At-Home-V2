
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User, Role } from '../types';
import { api } from '../services/api';
import { useToast } from '../hooks/useToast';
import Spinner from '../components/ui/Spinner';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isProvider: boolean;
  login: (email: string) => Promise<void>;
  signup: (fullName: string, email: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const addToast = useToast();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string) => {
    try {
      const userData = await api.login(email);
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      addToast('Login successful!', 'success');
    } catch (error) {
      addToast('Login failed. Please check your email.', 'error');
      throw error;
    }
  };
  
  const signup = async (fullName: string, email: string) => {
    try {
      const userData = await api.signup(fullName, email);
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      addToast('Signup successful! Welcome.', 'success');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      addToast(`Signup failed: ${errorMessage}`, 'error');
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    addToast('You have been logged out.', 'info');
  };

  const isAuthenticated = !!user;
  const isAdmin = user?.role === Role.ADMIN;
  const isProvider = user?.role === Role.DOCTOR || user?.role === Role.NURSE;
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isAdmin, isProvider, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
