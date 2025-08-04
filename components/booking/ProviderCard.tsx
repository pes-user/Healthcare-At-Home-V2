
import React from 'react';
import { Provider, Role } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface ProviderCardProps {
  provider: Provider;
  onBook: (provider: Provider) => void;
}

const ProviderCard: React.FC<ProviderCardProps> = ({ provider, onBook }) => {
  const roleDisplay = provider.role === Role.DOCTOR ? 'Doctor' : 'Nurse';
  
  return (
    <Card className="flex flex-col">
      <div className="p-6 flex-grow">
        <div className="flex items-center mb-4">
          <img src={provider.profile.imageUrl} alt={provider.fullName} className="w-20 h-20 rounded-full mr-4 object-cover" />
          <div>
            <h3 className="text-xl font-bold text-gray-800">{provider.fullName}</h3>
            <p className="text-primary-dark font-semibold">{provider.profile.specialty}</p>
            <p className="text-sm text-gray-500">{roleDisplay}</p>
          </div>
        </div>
        <p className="text-gray-600 mb-4 h-24 overflow-y-auto">{provider.profile.bio}</p>
        <div className="flex justify-between items-center text-sm">
          <span className="text-accent font-bold">⭐ {provider.profile.rating}</span>
          {provider.profile.hourlyRate && <span className="text-gray-700 font-semibold">${provider.profile.hourlyRate}/hr</span>}
        </div>
      </div>
      <div className="bg-gray-50 p-4">
        <Button onClick={() => onBook(provider)} className="w-full">
          View Availability
        </Button>
      </div>
    </Card>
  );
};

export default ProviderCard;
