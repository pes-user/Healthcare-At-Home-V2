import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { api } from '../../services/api';
import { Booking, BookingStatus } from '../../types';
import Spinner from '../../components/ui/Spinner';
import BookingTable from '../../components/dashboard/BookingTable';
import { useToast } from '../../hooks/useToast';

const ProviderDashboard: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const addToast = useToast();

  const fetchBookings = useCallback(async () => {
    if (user) {
      setLoading(true);
      try {
        const providerBookings = await api.getUserBookings(user.id, user.role);
        setBookings(providerBookings.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      } catch (error) {
        addToast('Failed to load your appointments.', 'error');
      } finally {
        setLoading(false);
      }
    }
  }, [user, addToast]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleStatusChange = async (bookingId: string, status: BookingStatus) => {
    try {
      await api.updateBookingStatus(bookingId, status);
      addToast(`Booking status updated to ${status}.`, 'success');
      fetchBookings(); // Refresh the list
    } catch (error) {
      addToast('Failed to update booking status.', 'error');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Provider Dashboard</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-primary-dark mb-4">My Schedule</h2>
        {loading ? (
          <div className="flex justify-center py-8"><Spinner /></div>
        ) : (
          <BookingTable bookings={bookings} onStatusChange={handleStatusChange} />
        )}
      </div>
    </div>
  );
};

export default ProviderDashboard;
