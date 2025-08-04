import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useToast } from '../hooks/useToast';
import { api } from '../services/api';
import { Role } from '../types';
import Spinner from '../components/ui/Spinner';

const CareersPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        roleApplied: Role.DOCTOR,
        specialty: '',
        experience: '',
        coverNote: '',
    });
    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const addToast = useToast();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setResumeFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!resumeFile) {
            addToast('Please upload your resume.', 'error');
            return;
        }
        setLoading(true);
        try {
            await api.submitApplication({
                ...formData,
                roleApplied: formData.roleApplied as Role.DOCTOR | Role.NURSE,
            });
            addToast('Application submitted successfully!', 'success');
            // Reset form
            setFormData({
                name: '', email: '', phone: '', roleApplied: Role.DOCTOR,
                specialty: '', experience: '', coverNote: ''
            });
            setResumeFile(null);
            (e.target as HTMLFormElement).reset();
        } catch (error) {
            addToast('Failed to submit application.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-800">Join Our Team</h1>
                <p className="text-lg text-gray-600 mt-2">We are always looking for passionate medical professionals to make a difference.</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-primary-dark mb-6">Apply Now</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} required />
                        <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
                        <Input label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Applying For</label>
                            <select name="roleApplied" value={formData.roleApplied} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-light focus:border-primary-light sm:text-sm">
                                <option value={Role.DOCTOR}>Doctor</option>
                                <option value={Role.NURSE}>Nurse</option>
                            </select>
                        </div>
                        <Input label="Specialty" name="specialty" value={formData.specialty} onChange={handleChange} required />
                        <Input label="Years of Experience" name="experience" type="number" value={formData.experience} onChange={handleChange} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cover Note</label>
                        <textarea name="coverNote" rows={4} value={formData.coverNote} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-light focus:border-primary-light sm:text-sm" required></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Upload Resume (PDF)</label>
                        <input type="file" name="resume" onChange={handleFileChange} accept=".pdf" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-primary-dark hover:file:bg-blue-100" required />
                    </div>
                    <div className="text-right">
                        <Button type="submit" size="lg" disabled={loading}>
                            {loading ? <Spinner size="sm" /> : 'Submit Application'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CareersPage;