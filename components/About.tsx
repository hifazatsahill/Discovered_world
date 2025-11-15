
import React from 'react';
import type { AboutData } from '../types';

interface AboutProps {
    aboutData: AboutData;
    onOpenContact: () => void;
}

const About: React.FC<AboutProps> = ({ aboutData, onOpenContact }) => {
    return (
        <div className="container mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{aboutData.title}</h2>
                <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Driving innovation through intelligent, agent-driven systems.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mb-16">
                <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
                    <h3 className="text-2xl font-bold text-purple-400 mb-4">{aboutData.mission.title}</h3>
                    <p className="text-gray-300">{aboutData.mission.text}</p>
                </div>
                <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
                    <h3 className="text-2xl font-bold text-purple-400 mb-4">{aboutData.vision.title}</h3>
                    <p className="text-gray-300">{aboutData.vision.text}</p>
                </div>
            </div>

            <div className="text-center mb-16">
                <h3 className="text-3xl font-bold text-white">Meet Our Team</h3>
                <p className="mt-2 text-lg text-gray-400">The architects of your digital future.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {aboutData.team.map((member) => (
                    <div key={member.name} className="text-center">
                        <img className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg" src={member.image} alt={member.name} />
                        <h4 className="text-xl font-semibold text-white">{member.name}</h4>
                        <p className="text-purple-400">{member.role}</p>
                    </div>
                ))}
            </div>

            <div className="mt-20 text-center">
                <h3 className="text-2xl font-bold text-white">Have a Project in Mind?</h3>
                <p className="mt-2 text-lg text-gray-400">Let's connect and build something extraordinary together.</p>
                <button
                    onClick={onOpenContact}
                    className="mt-6 px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105 duration-300"
                >
                    Contact Us
                </button>
            </div>
        </div>
    );
};

export default About;
