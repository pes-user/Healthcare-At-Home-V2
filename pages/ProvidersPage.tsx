
import React, { useState, useEffect } from 'react';
import { Provider } from '../types';
import { api } from '../services/api';
import ProviderCard from '../components/booking/ProviderCard';
import BookingModal from '../components/booking/BookingModal';
import Spinner from '../components/ui/Spinner';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { useNavigate } from 'react-router-dom';


const ProvidersPage: React.FC = () => {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { isAuthenticated } = useAuth();
  const addToast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    api.getProviders()
      .then(setProviders)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleBookClick = (provider: Provider) => {
    if(!isAuthenticated) {
        addToast("Please log in to book an appointment.", "info");
        navigate("/login");
        return;
    }
    setSelectedProvider(provider);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProvider(null);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Our Medical Professionals</h1>
      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {providers.map(provider => (
            <ProviderCard key={provider.id} provider={provider} onBook={handleBookClick} />
          ))}
        </div>
      )}
      <BookingModal 
        isOpen={isModalOpen}
        onClose={closeModal}
        provider={selectedProvider}
      />
    </div>
  );
};

export default ProvidersPage;
