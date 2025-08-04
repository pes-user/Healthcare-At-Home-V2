import React, { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import Card from '../../../components/ui/Card';
import Spinner from '../../../components/ui/Spinner';

const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState({ bookings: 0, providers: 0, applications: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [bookingsData, providersData, applicationsData] = await Promise.all([
                    api.getAllBookings(),
                    api.getAllProviders(),
                    api.getAllApplications(),
                ]);
                setStats({
                    bookings: bookingsData.length,
                    providers: providersData.length,
                    applications: applicationsData.length,
                });
            } catch (error) {
                console.error("Failed to fetch admin dashboard stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return <div className="flex justify-center items-center h-full"><Spinner size="lg" /></div>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-500">Total Bookings</h3>
                    <p className="text-4xl font-bold text-primary-dark mt-2">{stats.bookings}</p>
                </Card>
                <Card className="p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-500">Total Providers</h3>
                    <p className="text-4xl font-bold text-primary-dark mt-2">{stats.providers}</p>
                </Card>
                <Card className="p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-500">Job Applications</h3>
                    <p className="text-4xl font-bold text-primary-dark mt-2">{stats.applications}</p>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;
