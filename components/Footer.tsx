import React from 'react';
import type { FooterData } from '../types';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './icons/Icons';

interface FooterProps {
    footerData: FooterData;
    onOpenContact: () => void;
}

const iconMap: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
};


const Footer: React.FC<FooterProps> = ({ footerData, onOpenContact }) => {
    return (
        <footer className="bg-black text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                    <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
                        <h3 className="text-xl font-bold text-white mb-2">Discover World</h3>
                        <p className="text-sm">Intelligent systems for a modern world.</p>
                        <div className="flex space-x-4 mt-4">
                            {footerData.socialLinks.map(social => {
                                const Icon = iconMap[social.icon];
                                return Icon ? (
                                    <a key={social.icon} href={social.href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                                        <Icon className="h-6 w-6" />
                                    </a>
                                ) : null;
                            })}
                        </div>
                    </div>
                    {footerData.columns.map(column => (
                        <div key={column.title}>
                            <h4 className="font-semibold text-white mb-4">{column.title}</h4>
                            <ul className="space-y-2">
                                {column.links.map(link => (
                                    <li key={link.label}>
                                        <a href={link.href} onClick={link.action ? (e) => {e.preventDefault(); link.action?.()} : undefined} className="hover:text-white transition-colors">{link.label}</a>
                                    </li>
                                ))}
                                {column.title === 'Quick Links' && (
                                     <li>
                                        <button onClick={onOpenContact} className="hover:text-white transition-colors text-left">Contact</button>
                                     </li>
                                )}
                            </ul>
                        </div>
                    ))}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Contact Info</h4>
                        <ul className="space-y-2">
                            <li><a href={`tel:${footerData.contactInfo.phone}`} className="hover:text-white">{footerData.contactInfo.phone}</a></li>
                            <li><a href={`mailto:${footerData.contactInfo.email}`} className="hover:text-white">{footerData.contactInfo.email}</a></li>
                        </ul>
                    </div>
                     <div>
                        <h4 className="font-semibold text-white mb-4">Newsletter</h4>
                        <p className="text-sm mb-2">Subscribe for updates.</p>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className="flex">
                                <input type="email" placeholder="Your email" className="w-full bg-gray-800 text-white px-3 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-purple-500" />
                                <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded-r-md hover:bg-purple-700">Go</button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Discover World. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;