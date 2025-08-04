
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-4xl font-bold text-primary-dark mb-6 text-center">About HealthPoint</h1>
      
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">Our Mission</h2>
        <p className="text-gray-600 leading-relaxed">
          At HealthPoint, our mission is to revolutionize the healthcare experience by making it simple, transparent, and accessible for everyone. We believe that booking medical care should be as easy as booking a flight. We connect patients with a network of trusted, professional doctors and nurses, ensuring quality care is just a few clicks away.
        </p>
      </section>
      
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">What We Do</h2>
        <p className="text-gray-600 leading-relaxed">
          HealthPoint is a comprehensive platform designed for modern healthcare needs. Patients can browse provider profiles, compare specialties, and book appointments that fit their schedule. Providers get the tools they need to manage their availability, handle bookings, and focus on what they do best: caring for patients. For healthcare administrators, we offer a powerful dashboard to oversee operations, manage personnel, and ensure everything runs smoothly.
        </p>
      </section>
      
      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
                <h3 className="text-xl font-bold text-primary-light mb-2">Trust</h3>
                <p className="text-gray-600">We build trust through security, transparency, and connecting patients with vetted professionals.</p>
            </div>
            <div>
                <h3 className="text-xl font-bold text-primary-light mb-2">Accessibility</h3>
                <p className="text-gray-600">We are committed to creating a platform that is easy to use for people of all ages and technical abilities.</p>
            </div>
            <div>
                <h3 className="text-xl font-bold text-primary-light mb-2">Innovation</h3>
                <p className="text-gray-600">We continuously improve our technology to meet the evolving needs of patients and providers.</p>
            </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
