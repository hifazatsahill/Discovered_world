import React, { useState, useEffect, useCallback } from 'react';
import type { HeroData } from '../types';
import { ChevronLeftIcon, ChevronRightIcon } from './icons/Icons';

interface HeroProps {
    heroData: HeroData;
}

const Hero: React.FC<HeroProps> = ({ heroData }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [imagesLoaded, setImagesLoaded] = useState<Record<number, boolean>>({});
    const slides = heroData.slides;

    const nextSlide = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
    }, [slides.length]);

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
    };

    useEffect(() => {
        const slideInterval = setInterval(nextSlide, 5000);
        return () => clearInterval(slideInterval);
    }, [nextSlide]);

    const handleImageLoad = (index: number) => {
        setImagesLoaded(prev => ({ ...prev, [index]: true }));
    };

    const isCurrentSlideLoading = !imagesLoaded[currentIndex];

    return (
        <div className="relative w-full h-screen overflow-hidden bg-gray-900">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                >
                    <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover transition-opacity duration-500"
                        onLoad={() => handleImageLoad(index)}
                        style={{ opacity: imagesLoaded[index] ? 1 : 0 }}
                    />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
            ))}

            {isCurrentSlideLoading && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-gray-900">
                    <svg className="animate-spin h-10 w-10 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
            )}

            <div className={`relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 transition-opacity duration-500 ${isCurrentSlideLoading ? 'opacity-0' : 'opacity-100'}`}>
                <div className="max-w-4xl">
                     <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 animate-fade-in-down">
                         {slides[currentIndex].title}
                     </h1>
                     <div className="text-lg md:text-xl text-gray-300 mb-8 space-y-4 animate-fade-in-up">
                        {slides[currentIndex].description.map((p, i) => <p key={i}>{p}</p>)}
                     </div>
                </div>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 animate-fade-in-up animation-delay-300">
                    <button onClick={heroData.ctaPrimary.action} className="px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105 duration-300">
                        {heroData.ctaPrimary.text}
                    </button>
                    <button onClick={heroData.ctaSecondary.action} className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition-colors duration-300">
                        {heroData.ctaSecondary.text}
                    </button>
                </div>
            </div>

            <button
                onClick={prevSlide}
                className="absolute top-1/2 left-4 transform -translate-y-1/2 z-20 bg-black/50 text-white p-2 rounded-full hover:bg-black/75 transition"
                aria-label="Previous slide"
            >
                <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 z-20 bg-black/50 text-white p-2 rounded-full hover:bg-black/75 transition"
                aria-label="Next slide"
            >
                <ChevronRightIcon className="h-6 w-6" />
            </button>
            
            <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
                {slides.map((_, index) => (
                    <button 
                        key={index} 
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? 'bg-purple-500' : 'bg-gray-500/50 hover:bg-gray-500/75'}`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
            <style>{`
                @keyframes fade-in-down {
                    0% { opacity: 0; transform: translateY(-20px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                @keyframes fade-in-up {
                    0% { opacity: 0; transform: translateY(20px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }
                .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
                .animation-delay-300 { animation-delay: 0.3s; }
            `}</style>
        </div>
    );
};

export default Hero;