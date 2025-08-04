
import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useToast } from '../hooks/useToast';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const addToast = useToast();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate sending the message
        console.log('Contact form submitted:', formData);
        addToast('Your message has been sent!', 'success');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-3xl font-bold text-primary-dark mb-6">Get in Touch</h1>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input label="Your Name" name="name" value={formData.name} onChange={handleChange} required />
                    <Input label="Your Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                        <textarea name="message" rows={5} value={formData.message} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-light focus:border-primary-light sm:text-sm" required></textarea>
                    </div>
                    <Button type="submit" className="w-full" size="lg">Send Message</Button>
                </form>
            </div>
            <div className="flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Information</h2>
                <div className="space-y-4 text-gray-600">
                    <p><strong>Address:</strong> 123 Health St, MedCity, 54321</p>
                    <p><strong>Email:</strong> contact@healthpoint.dev</p>
                    <p><strong>Phone:</strong> (123) 456-7890</p>
                </div>
                <div className="mt-8">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Office Hours</h3>
                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 5:00 PM</p>
                    <p className="text-gray-600">Saturday - Sunday: Closed</p>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
