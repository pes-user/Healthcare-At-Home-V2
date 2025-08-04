import React, { useState, useEffect } from 'react';
import { api } from '../../../services/api';
import { Provider } from '../../../types';
import Spinner from '../../../components/ui/Spinner';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';

const AdminProviderManagement: React.FC = () => {
    const [providers, setProviders] = useState<Provider[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        api.getAllProviders()
            .then(setProviders)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Provider Management</h1>
            <Card>
                {loading ? (
                    <div className="flex justify-center items-center h-48"><Spinner size="lg" /></div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Name</th>
                                    <th scope="col" className="px-6 py-3">Role</th>
                                    <th scope="col" className="px-6 py-3">Specialty</th>
                                    <th scope="col" className="px-6 py-3">Email</th>
                                    <th scope="col" className="px-6 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {providers.map(provider => (
                                    <tr key={provider.id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{provider.fullName}</td>
                                        <td className="px-6 py-4">{provider.role}</td>
                                        <td className="px-6 py-4">{provider.profile.specialty}</td>
                                        <td className="px-6 py-4">{provider.email}</td>
                                        <td className="px-6 py-4">
                                            <Button size="sm" variant="outline" onClick={() => alert('Manage action placeholder')}>Manage</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default AdminProviderManagement;
