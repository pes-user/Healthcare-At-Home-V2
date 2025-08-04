
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const HomePage: React.FC = () => {
  return (
    <div className="text-center">
      {/* Hero Section */}
      <section className="bg-white rounded-lg shadow-lg p-8 md:p-16 mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary-dark mb-4">
          Quality Healthcare, On Your Schedule
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Easily book appointments with certified doctors and nurses for a wide range of personal care needs.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/providers">
            <Button size="lg">Find a Provider</Button>
          </Link>
          <Link to="/careers">
            <Button size="lg" variant="outline">Join Our Team</Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6">
            <div className="text-primary-light text-5xl mb-4">1</div>
            <h3 className="text-xl font-semibold mb-2">Find Your Provider</h3>
            <p className="text-gray-600">Browse through our list of qualified professionals. Filter by specialty and availability to find the perfect match for your needs.</p>
          </div>
          <div className="p-6">
            <div className="text-primary-light text-5xl mb-4">2</div>
            <h3 className="text-xl font-semibold mb-2">Book a Slot</h3>
            <p className="text-gray-600">Choose a care plan and select a time that works for you from the provider's calendar. The process is quick and secure.</p>
          </div>
          <div className="p-6">
            <div className="text-primary-light text-5xl mb-4">3</div>
            <h3 className="text-xl font-semibold mb-2">Get Quality Care</h3>
            <p className="text-gray-600">Attend your appointment and receive professional care. Manage all your bookings from your personal dashboard.</p>
          </div>
        </div>
      </section>
      
       {/* Call to Action */}
      <section className="bg-primary-dark text-white rounded-lg shadow-lg p-12 my-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Take Control of Your Health?</h2>
        <p className="mb-8 max-w-xl mx-auto">Join thousands of patients who trust HealthPoint for their medical needs.</p>
        <Link to="/signup">
            <Button size="lg" variant="secondary">Sign Up Today</Button>
        </Link>
      </section>

    </div>
  );
};

export default HomePage;
