
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 text-white">
            <div className="container mx-auto px-6 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <div className="mb-4 md:mb-0">
                        <h3 className="text-xl font-bold">White Globe Pagadian</h3>
                        <p className="text-gray-400">Your Local Service Partner.</p>
                    </div>
                    <div className="text-gray-400">
                        &copy; {new Date().getFullYear()} White Globe Pagadian. All Rights Reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
