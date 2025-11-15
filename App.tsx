



import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { HeaderData, HeroData, FAQItem, Service, AboutData, FooterData, LocationItem } from './types';
import { monitoringAgentDispatcher } from './services/agentService';

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Locations from './components/Locations';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import HelpModal from './components/HelpModal';

const App: React.FC = () => {
    const [headerData, setHeaderData] = useState<HeaderData | null>(null);
    const [heroData, setHeroData] = useState<HeroData | null>(null);
    const [aboutData, setAboutData] = useState<AboutData | null>(null);
    const [servicesData, setServicesData] = useState<Service[] | null>(null);
    const [locationsData, setLocationsData] = useState<LocationItem[] | null>(null);
    const [faqData, setFaqData] = useState<FAQItem[] | null>(null);
    const [footerData, setFooterData] = useState<FooterData | null>(null);
    
    const [isContactModalOpen, setContactModalOpen] = useState(false);
    const [isHelpModalOpen, setHelpModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const openContactModal = useCallback(() => setContactModalOpen(true), []);
    const openHelpModal = useCallback(() => setHelpModalOpen(true), []);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        try {
            const [headerRes, heroRes, aboutRes, servicesRes, locationsRes, faqRes, footerRes] = await Promise.all([
                monitoringAgentDispatcher({ intent: 'getHeaderData' }),
                monitoringAgentDispatcher({ intent: 'getHeroData' }),
                monitoringAgentDispatcher({ intent: 'getAboutData' }),
                monitoringAgentDispatcher({ intent: 'getServicesData' }),
                monitoringAgentDispatcher({ intent: 'getLocationsData' }),
                monitoringAgentDispatcher({ intent: 'getFAQData' }),
                monitoringAgentDispatcher({ intent: 'getFooterData' }),
            ]);
            
            setHeaderData(headerRes.result as HeaderData);
            setHeroData({
                ...(heroRes.result as HeroData),
                ctaSecondary: {
                    text: (heroRes.result as HeroData).ctaSecondary.text,
                    action: openContactModal
                }
            });
            setAboutData(aboutRes.result as AboutData);
            setServicesData(servicesRes.result as Service[]);
            setLocationsData(locationsRes.result as LocationItem[]);
            setFaqData(faqRes.result as FAQItem[]);
            setFooterData(footerRes.result as FooterData);
        } catch (error) {
            console.error("Failed to load initial data", error);
        } finally {
            setIsLoading(false);
        }
    }, [openContactModal]);

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
                <div className="flex flex-col items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="mt-4 text-lg">Initializing Agents...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-900 text-gray-100 font-serif">
            {headerData && <Header headerData={headerData} onOpenContact={openContactModal} onOpenHelp={openHelpModal} />}
            <main>
                <section id="hero">{heroData && <Hero heroData={heroData} />}</section>
                <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800">{aboutData && <About aboutData={aboutData} onOpenContact={openContactModal} />}</section>
                <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">{servicesData && <Services services={servicesData} />}</section>
                <section id="locations" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800">{locationsData && <Locations locations={locationsData} />}</section>
                <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">{faqData && <FAQ items={faqData} />}</section>
            </main>
            {footerData && <Footer footerData={footerData} onOpenContact={openContactModal} />}

            <ContactModal isOpen={isContactModalOpen} onClose={() => setContactModalOpen(false)} />
            <HelpModal isOpen={isHelpModalOpen} onClose={() => setHelpModalOpen(false)} />
        </div>
    );
};

export default App;