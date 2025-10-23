
import React, { useState, useCallback } from 'react';
import { SERVICES } from '../constants';
import type { BookingDetails } from '../types';
import { generateServiceDescription } from '../services/geminiService';

const BookingForm: React.FC = () => {
    const [formData, setFormData] = useState<BookingDetails>({
        name: '',
        contact: '',
        address: '',
        service: SERVICES[0]?.title || '',
        date: '',
        details: ''
    });
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleGenerateDescription = useCallback(async () => {
        if (!formData.service) {
            alert('Please select a service first.');
            return;
        }
        setIsGenerating(true);
        const generatedText = await generateServiceDescription(formData.service, formData.details);
        setFormData(prev => ({...prev, details: generatedText}));
        setIsGenerating(false);
    }, [formData.service, formData.details]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Booking Submitted:", formData);
        setIsSubmitted(true);
        // Here you would typically send the data to a backend server
    };

    if (isSubmitted) {
        return (
            <section id="booking-form" className="py-20 bg-brand-gray">
                <div className="container mx-auto px-6 text-center">
                    <div className="bg-white p-8 rounded-lg shadow-xl max-w-2xl mx-auto">
                        <svg className="h-16 w-16 text-green-500 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Thank You!</h2>
                        <p className="text-gray-600 text-lg">Your booking request has been received. We will contact you shortly to confirm the details.</p>
                        <button onClick={() => setIsSubmitted(false)} className="mt-6 bg-brand-blue text-white font-semibold py-2 px-6 rounded-lg hover:bg-brand-blue-light transition duration-300">
                            Book Another Service
                        </button>
                    </div>
                </div>
            </section>
        );
    }
    

    return (
        <section id="booking-form" className="py-20 bg-brand-gray">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800">Book a Service</h2>
                    <p className="text-lg text-gray-600 mt-2">Fill out the form below and we'll get in touch with you.</p>
                </div>
                <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue" required />
                            </div>
                            <div>
                                <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                                <input type="tel" id="contact" name="contact" value={formData.contact} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue" required />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address in Pagadian</label>
                            <input type="text" id="address" name="address" value={formData.address} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue" required />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service</label>
                                <select id="service" name="service" value={formData.service} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue" required>
                                    {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                                <input type="date" id="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue" required />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="details" className="block text-sm font-medium text-gray-700 mb-1">Service Details</label>
                            <textarea id="details" name="details" value={formData.details} onChange={handleInputChange} rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue" placeholder="Tell us more about your needs..."></textarea>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            <button
                                type="button"
                                onClick={handleGenerateDescription}
                                disabled={isGenerating}
                                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-brand-blue bg-blue-100 hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                {isGenerating ? (
                                    <svg className="animate-spin h-5 w-5 text-brand-blue" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                ) : (
                                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 3a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0V4.25A5.25 5.25 0 005.25 9.5H7a.75.75 0 010 1.5H5.25A6.75 6.75 0 0112 4.02v.02a.75.75 0 011.5 0v-.02A8.25 8.25 0 003.75 9.5H2a.75.75 0 010-1.5h1.75A6.75 6.75 0 0110 3z" clipRule="evenodd" />
                                        <path fillRule="evenodd" d="M10 17a.75.75 0 01-.75-.75V12.75a.75.75 0 011.5 0V16.25A5.25 5.25 0 0014.75 10.5H13a.75.75 0 010-1.5h1.75a6.75 6.75 0 01-6.75 6.75v.02a.75.75 0 01-1.5 0v-.02A8.25 8.25 0 0016.25 10.5H18a.75.75 0 010 1.5h-1.75a6.75 6.75 0 01-6.5 6.48V17z" clipRule="evenodd" />
                                    </svg>

                                )}
                                {isGenerating ? 'Generating...' : 'Help me describe'}
                            </button>
                            <button type="submit" className="w-full sm:w-auto bg-brand-blue text-white font-bold py-3 px-8 rounded-lg hover:bg-brand-blue-light transition duration-300">
                                Submit Booking
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default BookingForm;
