import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../../services/api';
import { Booking, BookingStatus } from '../../../types';
import Spinner from '../../../components/ui/Spinner';
import BookingTable from '../../../components/dashboard/BookingTable';
import { useToast } from '../../../hooks/useToast';

const AdminBookingManagement: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const addToast = useToast();

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const allBookings = await api.getAllBookings();
      setBookings(allBookings.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    } catch (error) {
      addToast('Failed to load bookings.', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleStatusChange = async (bookingId: string, status: BookingStatus) => {
    try {
      await api.updateBookingStatus(bookingId, status);
      addToast('Booking cancelled successfully.', 'success');
      fetchBookings(); // Refresh the list
    } catch (error) {
      addToast('Failed to cancel booking.', 'error');
    }
  };
  
  return (
    <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Booking Management</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
            {loading ? (
            <div className="flex justify-center py-8"><Spinner /></div>
            ) : (
            <BookingTable bookings={bookings} onStatusChange={handleStatusChange} />
            )}
        </div>
    </div>
  );
};

export default AdminBookingManagement;
