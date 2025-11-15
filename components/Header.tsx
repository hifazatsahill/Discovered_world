import React, { useState } from 'react';
import type { HeaderData, NavItem } from '../types';
import { MenuIcon, XIcon, ChevronDownIcon, ExternalLinkIcon } from './icons/Icons';

interface HeaderProps {
    headerData: HeaderData;
    onOpenContact: () => void;
    onOpenHelp: () => void;
}

const NavLink: React.FC<{ item: NavItem, isMobile?: boolean }> = ({ item, isMobile }) => {
    const [isDropdownOpen, setDropdownOpen] = useState(false);

    const hasDropdown = item.dropdown && item.dropdown.length > 0;

    const handleMouseEnter = () => {
        if (!isMobile) setDropdownOpen(true);
    };

    const handleMouseLeave = () => {
        if (!isMobile) setDropdownOpen(false);
    };

    const toggleDropdown = (e: React.MouseEvent) => {
        if (isMobile && hasDropdown) {
            e.preventDefault();
            setDropdownOpen(!isDropdownOpen);
        }
    };
    
    return (
        <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <a
                href={item.href}
                onClick={(e) => {
                    toggleDropdown(e);
                    if (item.action) {
                        e.preventDefault();
                        item.action();
                    }
                }}
                className="flex items-center text-gray-300 hover:text-white transition-colors duration-200"
                target={item.isExternal ? "_blank" : "_self"}
                rel={item.isExternal ? "noopener noreferrer" : ""}
            >
                {item.label}
                {hasDropdown && <ChevronDownIcon className={`ml-1 h-4 w-4 transform transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />}
                {item.isExternal && <ExternalLinkIcon className="ml-1 h-4 w-4" />}
            </a>
            {hasDropdown && isDropdownOpen && (
                 <div className={`
                    ${isMobile ? 'pl-4 mt-2 w-full' : 'absolute top-full left-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg z-20 py-1'}
                `}>
                    {item.dropdown?.map((subItem) => (
                         <a
                            key={subItem.label}
                            href={subItem.href}
                            onClick={(e) => {
                                if (subItem.action) {
                                    e.preventDefault();
                                    subItem.action();
                                }
                            }}
                            className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white w-full text-left"
                         >
                            {subItem.label}
                         </a>
                    ))}
                </div>
            )}
        </div>
    );
};

const Header: React.FC<HeaderProps> = ({ headerData, onOpenContact, onOpenHelp }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="sticky top-0 z-50 p-2 sm:p-4">
            <header className="bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-lg shadow-purple-500/20 max-w-7xl mx-auto ring-1 ring-white/10">
                <div className="px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center">
                            {headerData.logo && <img src={headerData.logo.imageUrl} alt={headerData.logo.altText} className="h-10 w-auto" />}
                        </div>

                        <nav className="hidden md:flex md:items-center md:space-x-8">
                            {headerData.navItems.map((item) => <NavLink key={item.label} item={item} />)}
                        </nav>

                        <div className="hidden md:flex items-center space-x-4">
                            <button onClick={onOpenHelp} className="px-4 py-2 text-sm font-medium text-white bg-transparent border border-purple-500 rounded-md hover:bg-purple-600 transition-colors">
                                Help
                            </button>
                            <button onClick={onOpenContact} className="px-4 py-2 text-sm font-medium text-white bg-purple-600 border border-purple-600 rounded-md hover:bg-purple-700 transition-colors">
                                Contact
                            </button>
                        </div>

                        <div className="md:hidden flex items-center">
                            <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} aria-label="Open main menu" aria-expanded={isMobileMenuOpen}>
                                {isMobileMenuOpen ? <XIcon className="h-6 w-6 text-white" /> : <MenuIcon className="h-6 w-6 text-white" />}
                            </button>
                        </div>
                    </div>
                </div>

                {isMobileMenuOpen && (
                    <div className="md:hidden px-4 pt-2 pb-4 space-y-4 border-t border-gray-800">
                         {headerData.navItems.map((item) => <NavLink key={item.label} item={item} isMobile />)}
                         <div className="pt-4 border-t border-gray-700 flex flex-col space-y-4">
                             <button onClick={() => { onOpenHelp(); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-white bg-transparent border border-purple-500 hover:bg-purple-600 transition-colors">
                                 Help
                             </button>
                             <button onClick={() => { onOpenContact(); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-white bg-purple-600 hover:bg-purple-700 transition-colors">
                                 Contact
                             </button>
                         </div>
                    </div>
                )}
            </header>
        </div>
    );
};

export default Header;