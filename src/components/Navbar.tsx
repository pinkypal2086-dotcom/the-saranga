/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, CalendarDays, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
  onOrderOnlineTrigger: () => void;
}

export default function Navbar({ onNavClick, activeSection, onOrderOnlineTrigger }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Story' },
    { id: 'menu', label: 'Menu' },
    { id: 'signatures', label: 'Signatures' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reservations', label: 'Reservations' },
    { id: 'celebrations', label: 'Private Dining' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavClick(id);
  };

  return (
    <>
      <header
        id="main-nav-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'luxury-glass py-4 shadow-xl border-b border-gold-300/10'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo Brand */}
          <button
            id="brand-logo-btn"
            onClick={() => handleLinkClick('home')}
            className="flex flex-col items-start cursor-pointer text-left"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-widest text-gold-200 hover:text-gold-100 transition-colors duration-300 uppercase font-medium">
              THE SARANGA
            </span>
            <span className="text-[9px] tracking-[0.3em] text-gold-400 font-sans uppercase">
              Fine Indian Cuisine • Pure Veg
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav id="desktop-navbar" className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`relative font-sans text-xs tracking-wider uppercase transition-colors duration-300 py-1 cursor-pointer ${
                  activeSection === link.id
                    ? 'text-gold-200 font-semibold'
                    : 'text-charcoal-300 hover:text-gold-100'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Call / Book CTA actions */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              id="header-phone-cta"
              href="tel:9350426533"
              className="flex items-center gap-2 text-xs font-sans text-gold-300 hover:text-gold-100 transition-colors uppercase tracking-wider mr-1"
            >
              <Phone size={14} className="text-gold-400" />
              <span>+91 93504 26533</span>
            </a>
            <button
              id="header-reserve-btn"
              onClick={() => handleLinkClick('reservations')}
              className="luxury-glass cursor-pointer hover:bg-gold-400 hover:text-charcoal-950 transition-all duration-300 border border-gold-300/30 text-gold-200 px-4 py-2 rounded-full font-sans text-xs uppercase tracking-widest flex items-center gap-1.5"
            >
              <CalendarDays size={12} />
              Book Table
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <button
            id="mobile-menu-hamburger"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-gold-200 hover:text-gold-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-45 luxury-glass bg-charcoal-950/98 pt-28 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left font-serif text-2xl tracking-wider ${
                    activeSection === link.id
                      ? 'text-gold-200 font-bold border-l-2 border-gold-400 pl-3'
                      : 'text-charcoal-300 pl-0'
                  } transition-all duration-200`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Mobile Contact info */}
            <div className="border-t border-gold-300/10 pt-6 mt-10 space-y-4">
              <p className="text-[10px] tracking-widest text-gold-400 uppercase font-sans">
                Reservations & Takeaway
              </p>
              <div className="flex flex-col space-y-2">
                <a
                  href="tel:9350426533"
                  className="flex items-center gap-3 text-sm text-charcoal-100 hover:text-gold-200 transition-colors"
                >
                  <Phone size={16} className="text-gold-400" />
                  <span>+91 93504 26533</span>
                </a>
                <a
                  href="tel:9113006519"
                  className="flex items-center gap-3 text-sm text-charcoal-100 hover:text-gold-200 transition-colors"
                >
                  <Phone size={16} className="text-gold-400" />
                  <span>+91 91130 06519</span>
                </a>
              </div>
              <p className="text-xs text-charcoal-400 font-sans">
                Near, Chungi, Lautan, Naraingarh, Haryana 134203
              </p>
              <div className="flex flex-col gap-2.5">
                <button
                  id="mobile-drawer-reserve-btn"
                  onClick={() => handleLinkClick('reservations')}
                  className="w-full text-center bg-gold-400 hover:bg-gold-500 text-charcoal-950 font-sans font-semibold text-xs py-3.5 rounded-full uppercase tracking-widest transition-all shadow-md flex justify-center items-center gap-2 cursor-pointer"
                >
                  <CalendarDays size={14} />
                  Book A Table
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
