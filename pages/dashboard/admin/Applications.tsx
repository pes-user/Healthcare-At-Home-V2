import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../../services/api';
import { JobApplication, ApplicationStatus } from '../../../types';
import Spinner from '../../../components/ui/Spinner';
import Card from '../../../components/ui/Card';
import { useToast } from '../../../hooks/useToast';

const ApplicationStatusColors: { [key in ApplicationStatus]: string } = {
  [ApplicationStatus.SUBMITTED]: 'bg-gray-200 text-gray-800',
  [ApplicationStatus.REVIEWED]: 'bg-blue-100 text-blue-800',
  [ApplicationStatus.SHORTLISTED]: 'bg-yellow-100 text-yellow-800',
  [ApplicationStatus.HIRED]: 'bg-green-100 text-green-800',
  [ApplicationStatus.REJECTED]: 'bg-red-100 text-red-800',
};

const AdminApplicationManagement: React.FC = () => {
    const [applications, setApplications] = useState<JobApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const addToast = useToast();

    const fetchApplications = useCallback(async () => {
        setLoading(true);
        try {
            const apps = await api.getAllApplications();
            setApplications(apps.sort((a,b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()));
        } catch (error) {
            addToast('Failed to load applications.', 'error');
        } finally {
            setLoading(false);
        }
    }, [addToast]);

    useEffect(() => {
        fetchApplications();
    }, [fetchApplications]);
    
    const handleStatusChange = async (appId: string, newStatus: ApplicationStatus) => {
        try {
            await api.updateApplicationStatus(appId, newStatus);
            addToast('Application status updated.', 'success');
            fetchApplications();
        } catch (error) {
            addToast('Failed to update status.', 'error');
        }
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Application Management</h1>
            <Card>
                 {loading ? (
                    <div className="flex justify-center items-center h-48"><Spinner size="lg" /></div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Applicant Name</th>
                                    <th scope="col" className="px-6 py-3">Role Applied</th>
                                    <th scope="col" className="px-6 py-3">Submitted At</th>
                                    <th scope="col" className="px-6 py-3">Status</th>
                                    <th scope="col" className="px-6 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.length > 0 ? applications.map(app => (
                                    <tr key={app.id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{app.name}</td>
                                        <td className="px-6 py-4">{app.roleApplied}</td>
                                        <td className="px-6 py-4">{new Date(app.submittedAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${ApplicationStatusColors[app.status]}`}>
                                                {app.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                             <select 
                                                value={app.status} 
                                                onChange={(e) => handleStatusChange(app.id, e.target.value as ApplicationStatus)}
                                                className="text-xs border border-gray-300 rounded-md shadow-sm focus:ring-primary-light focus:border-primary-light"
                                            >
                                                {Object.values(ApplicationStatus).map(status => (
                                                    <option key={status} value={status}>{status}</option>
                                                ))}
                                            </select>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={5} className="text-center py-8 text-gray-500">No applications found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default AdminApplicationManagement;
