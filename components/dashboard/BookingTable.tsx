
import React from 'react';
import { Booking, BookingStatus, Role } from '../../types';
import Button from '../ui/Button';
import { useAuth } from '../../hooks/useAuth';

interface BookingTableProps {
  bookings: Booking[];
  onStatusChange?: (bookingId: string, newStatus: BookingStatus) => void;
}

const statusColors: { [key in BookingStatus]: string } = {
  [BookingStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
  [BookingStatus.ACCEPTED]: 'bg-blue-100 text-blue-800',
  [BookingStatus.CONFIRMED]: 'bg-indigo-100 text-indigo-800', // might not use
  [BookingStatus.COMPLETED]: 'bg-green-100 text-green-800',
  [BookingStatus.CANCELLED]: 'bg-red-100 text-red-800',
};

const BookingTable: React.FC<BookingTableProps> = ({ bookings, onStatusChange }) => {
  const { user } = useAuth();
  
  const formatDate = (dateString: string) => new Date(dateString).toLocaleString();

  const renderActions = (booking: Booking) => {
    if (!user || !onStatusChange) return null;

    if (user.role === Role.PATIENT) {
        if (booking.status === BookingStatus.PENDING || booking.status === BookingStatus.ACCEPTED) {
            return <Button size="sm" variant="danger" onClick={() => onStatusChange(booking.id, BookingStatus.CANCELLED)}>Cancel</Button>;
        }
    } else if (user.role === Role.DOCTOR || user.role === Role.NURSE) {
        if(booking.status === BookingStatus.PENDING) {
            return (
                <div className="flex space-x-2">
                    <Button size="sm" variant="secondary" onClick={() => onStatusChange(booking.id, BookingStatus.ACCEPTED)}>Accept</Button>
                    <Button size="sm" variant="danger" onClick={() => onStatusChange(booking.id, BookingStatus.CANCELLED)}>Decline</Button>
                </div>
            );
        }
        if(booking.status === BookingStatus.ACCEPTED) {
            return <Button size="sm" variant="primary" onClick={() => onStatusChange(booking.id, BookingStatus.COMPLETED)}>Mark as Complete</Button>;
        }
    } else if (user.role === Role.ADMIN) {
        if (booking.status !== BookingStatus.COMPLETED && booking.status !== BookingStatus.CANCELLED) {
             return <Button size="sm" variant="danger" onClick={() => onStatusChange(booking.id, BookingStatus.CANCELLED)}>Force Cancel</Button>;
        }
    }
    return null;
  };
  
  const columns = [
    { key: 'roleSpecific', label: user?.role === Role.PATIENT ? 'Provider' : 'Patient' },
    { key: 'plan', label: 'Care Plan' },
    { key: 'time', label: 'Appointment Time' },
    { key: 'status', label: 'Status' },
    { key: 'actions', label: 'Actions' },
  ];
  
  if (user?.role === Role.ADMIN) {
      columns.unshift({ key: 'patient', label: 'Patient' });
      columns[1] = { key: 'provider', label: 'Provider' };
  }


  return (
    <div className="bg-white shadow-md rounded-lg overflow-x-auto">
      <table className="w-full min-w-max text-sm text-left text-gray-500">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
          <tr>
            {columns.map(col => <th key={col.key} scope="col" className="px-6 py-3">{col.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {bookings.length > 0 ? bookings.map((booking) => (
            <tr key={booking.id} className="bg-white border-b hover:bg-gray-50">
              {user?.role === Role.ADMIN && <td className="px-6 py-4">{booking.patient?.fullName}</td>}
              <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                {user?.role === Role.PATIENT ? booking.provider?.fullName : booking.patient?.fullName}
              </td>
              <td className="px-6 py-4">{booking.plan?.name}</td>
              <td className="px-6 py-4">{booking.slot?.startTime ? formatDate(booking.slot.startTime) : 'N/A'}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[booking.status]}`}>
                  {booking.status}
                </span>
              </td>
              <td className="px-6 py-4">{renderActions(booking)}</td>
            </tr>
          )) : (
            <tr>
                <td colSpan={columns.length} className="text-center py-8 text-gray-500">No bookings found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BookingTable;
