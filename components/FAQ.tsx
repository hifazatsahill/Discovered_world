
import React, { useState } from 'react';
import type { FAQItem } from '../types';
import { ChevronDownIcon } from './icons/Icons';

interface FAQProps {
    items: FAQItem[];
}

const FAQAccordionItem: React.FC<{ item: FAQItem }> = ({ item }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-700">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex justify-between items-center w-full py-5 text-left"
                aria-expanded={isOpen}
            >
                <span className="text-lg font-medium text-white">{item.question}</span>
                <ChevronDownIcon className={`w-6 h-6 text-purple-400 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <div className="pb-5 pr-10 text-gray-400">
                    {item.answer}
                </div>
            </div>
        </div>
    );
};

const FAQ: React.FC<FAQProps> = ({ items }) => {
    return (
        <div className="container mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h2>
                <p className="mt-4 text-lg text-gray-400">Can't find the answer you're looking for? Reach out to our team.</p>
            </div>
            <div className="max-w-3xl mx-auto">
                {items.map((item, index) => (
                    <FAQAccordionItem key={index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default FAQ;
