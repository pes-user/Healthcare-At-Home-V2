
import React, { useState, useEffect } from 'react';
import { Provider, CarePlan, AvailabilitySlot } from '../../types';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Spinner from '../ui/Spinner';
import { api } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  provider: Provider | null;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, provider }) => {
  const [step, setStep] = useState(1);
  const [carePlans, setCarePlans] = useState<CarePlan[]>([]);
  const [availability, setAvailability] = useState<AvailabilitySlot[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<CarePlan | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<AvailabilitySlot | null>(null);
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  const { user } = useAuth();
  const addToast = useToast();

  useEffect(() => {
    if (isOpen && provider) {
      setLoading(true);
      Promise.all([api.getCarePlans(), api.getProviderAvailability(provider.id)])
        .then(([plans, slots]) => {
          setCarePlans(plans);
          setAvailability(slots);
        })
        .catch(() => addToast('Failed to load booking information.', 'error'))
        .finally(() => setLoading(false));
    } else {
        // Reset state on close
        setStep(1);
        setSelectedPlan(null);
        setSelectedSlot(null);
    }
  }, [isOpen, provider, addToast]);
  
  const handlePlanSelect = (plan: CarePlan) => {
    setSelectedPlan(plan);
    setStep(2);
  };
  
  const handleBookingConfirm = async () => {
    if (!user || !provider || !selectedSlot || !selectedPlan) return;
    setBookingLoading(true);
    try {
        await api.createBooking(user.id, provider.id, selectedSlot.id, selectedPlan.id);
        addToast('Booking successful! Awaiting provider confirmation.', 'success');
        onClose();
    } catch(error) {
        addToast('Booking failed. The slot may have been taken.', 'error');
    } finally {
        setBookingLoading(false);
    }
  };

  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  const formatTime = (dateString: string) => new Date(dateString).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={provider ? `Book an appointment with ${provider.fullName}` : 'Book an appointment'}>
      {loading ? (
        <div className="flex justify-center items-center h-48"><Spinner /></div>
      ) : (
        <div>
          {step === 1 && (
            <div>
              <h4 className="text-lg font-semibold mb-3">Step 1: Select a Care Plan</h4>
              <div className="space-y-3">
                {carePlans.map(plan => (
                  <div key={plan.id} onClick={() => handlePlanSelect(plan)} className="p-4 border rounded-lg cursor-pointer hover:bg-gray-100 hover:border-primary-light">
                    <h5 className="font-bold">{plan.name}</h5>
                    <p className="text-sm text-gray-600">{plan.description}</p>
                    <div className="flex justify-between items-center mt-2 text-sm">
                        <span>Duration: {plan.duration} mins</span>
                        <span className="font-semibold">${plan.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && selectedPlan && (
            <div>
              <h4 className="text-lg font-semibold mb-3">Step 2: Select an Available Slot</h4>
              <p className="mb-4 text-sm">You selected: <span className="font-semibold">{selectedPlan.name}</span></p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-64 overflow-y-auto">
                {availability.length > 0 ? availability.map(slot => (
                  <button key={slot.id} onClick={() => setSelectedSlot(slot)} className={`p-3 border rounded-lg text-center transition-colors ${selectedSlot?.id === slot.id ? 'bg-primary-dark text-white' : 'hover:border-primary-light'}`}>
                    <p className="font-semibold">{formatDate(slot.startTime)}</p>
                    <p className="text-sm">{formatTime(slot.startTime)}</p>
                  </button>
                )) : <p className="col-span-full text-center text-gray-500">No available slots.</p>}
              </div>
              <div className="mt-6 flex justify-between items-center">
                  <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                  <Button onClick={handleBookingConfirm} disabled={!selectedSlot || bookingLoading}>
                    {bookingLoading ? <Spinner size="sm"/> : `Confirm Booking`}
                  </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
};

export default BookingModal;
