
import React from 'react';
import type { LocationItem } from '../types';
import { ExternalLinkIcon } from './icons/Icons';

interface LocationsProps {
    locations: LocationItem[];
}

const Locations: React.FC<LocationsProps> = ({ locations }) => {
    return (
        <div className="container mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Discover Pakistan's Natural Beauty</h2>
                <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Explore some of the most breathtaking landscapes in the world.</p>
            </div>

            <div className="space-y-16">
                {locations.map((location, index) => (
                    <div id={location.id} key={location.id} className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="md:w-1/2">
                            <img src={location.image} alt={location.name} className="rounded-lg shadow-2xl object-cover w-full h-auto" />
                        </div>
                        <div className="md:w-1/2">
                            <h3 className="text-3xl font-bold text-purple-400 mb-4">{location.name}</h3>
                            <div className="space-y-4 text-gray-300">
                                {location.description.map((p, i) => <p key={i}>{p}</p>)}
                            </div>
                            {location.learnMoreUrl && (
                                <div className="mt-6">
                                    <a
                                        href={location.learnMoreUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105 duration-300"
                                    >
                                        Learn More
                                        <ExternalLinkIcon className="ml-2 h-5 w-5" />
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Locations;
