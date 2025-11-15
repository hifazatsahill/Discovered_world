
import React from 'react';
import type { Service } from '../types';

interface ServicesProps {
    services: Service[];
}

const Services: React.FC<ServicesProps> = ({ services }) => {
    return (
        <div className="container mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Our Services</h2>
                <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">We deliver end-to-end solutions to power your digital transformation.</p>
            </div>

            <div className="space-y-16">
                {services.map((service, index) => (
                    <div id={service.id} key={service.id} className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="md:w-1/2">
                            <img src={service.image} alt={service.title} className="rounded-lg shadow-2xl object-cover w-full h-auto" />
                        </div>
                        <div className="md:w-1/2">
                            <h3 className="text-3xl font-bold text-purple-400 mb-4">{service.title}</h3>
                            <div className="space-y-4 text-gray-300">
                                {service.description.map((p, i) => <p key={i}>{p}</p>)}
                            </div>
                            {service.codeSnippet && (
                                <div className="mt-6 bg-gray-900 rounded-lg overflow-hidden shadow-lg">
                                    <div className="bg-gray-800 p-2 text-xs text-gray-400">
                                        Example Code
                                    </div>
                                    <pre className="p-4 text-sm text-white overflow-x-auto">
                                        <code>{service.codeSnippet}</code>
                                    </pre>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;
