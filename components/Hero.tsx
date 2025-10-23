
import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="relative bg-cover bg-center text-white py-32 px-6" style={{ backgroundImage: "url('https://picsum.photos/1600/800?image=998&blur=2')" }}>
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className="relative container mx-auto text-center z-10">
                <h2 className="text-5xl font-extrabold leading-tight mb-4">Quality Services, Right at Your Doorstep</h2>
                <p className="text-xl mb-8 max-w-3xl mx-auto">
                    White Globe Pagadian connects you with trusted, skilled professionals for all your home and business needs.
                </p>
                <a href="#booking-form" className="bg-brand-blue-light text-white font-bold py-3 px-8 rounded-full hover:bg-brand-blue transition duration-300 text-lg">
                    Get a Free Quote
                </a>
            </div>
        </section>
    );
};

export default Hero;
