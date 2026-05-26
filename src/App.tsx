/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sparkles, ArrowUp, Compass, Heart, Phone, UtensilsCrossed, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import SignatureDishes from './components/SignatureDishes';
import Gallery from './components/Gallery';
import Reservations from './components/Reservations';
import PrivateDining from './components/PrivateDining';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import OrderOnlineModal from './components/OrderOnlineModal';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isOrderOnlineOpen, setIsOrderOnlineOpen] = useState(false);

  // Monitor scrolling to highlight the active navigation section
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sections = [
        'home',
        'about',
        'menu',
        'signatures',
        'gallery',
        'reservations',
        'celebrations',
        'reviews',
        'contact',
      ];

      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div id="saranga-grand-canvas" className="min-h-screen bg-charcoal-950 text-gold-100 flex flex-col font-sans selection:bg-gold-500 selection:text-charcoal-950 antialiased overflow-x-hidden">
      
      {/* Premium Multi-Section Navigation */}
      <Navbar onNavClick={scrollToSection} activeSection={activeSection} onOrderOnlineTrigger={() => setIsOrderOnlineOpen(true)} />

      {/* Main content body flow */}
      <main className="flex-1">
        
        {/* SECTION 1: Home Hero Stage */}
        <Hero
          onMenuTrigger={() => scrollToSection('menu')}
          onReserveTrigger={() => scrollToSection('reservations')}
          onOrderOnlineTrigger={() => setIsOrderOnlineOpen(true)}
        />

        {/* SECTION 2: Storytelling About */}
        <About />

        {/* SECTION 3: Deep Menu Catalog */}
        <Menu onOrderOnlineTrigger={() => setIsOrderOnlineOpen(true)} />

        {/* SECTION 4: Signature Dishes block */}
        <SignatureDishes onReserveTrigger={() => scrollToSection('reservations')} />

        {/* SECTION 5: Imagery Gallery block */}
        <Gallery onReserveTrigger={() => scrollToSection('reservations')} />

        {/* SECTION 6: High-End Interactive Booking System */}
        <Reservations />

        {/* SECTION 7: Celebrations & Private Dining Room */}
        <PrivateDining onReserveTrigger={() => scrollToSection('reservations')} />

        {/* SECTION 8: Patrons Testimonial chronicles */}
        <Reviews />

        {/* SECTION 9: Location, Map & Direct Form box */}
        <Contact />

      </main>

      {/* Premium Visual Footer Panel */}
      <footer id="saranga-footer" className="bg-charcoal-950 border-t border-gold-300/10 py-16 text-xs text-charcoal-300 tracking-wide font-sans relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          
          {/* Col 1: Brand & Logo Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg tracking-widest text-gold-200 uppercase font-bold">
              THE SARANGA
            </h4>
            <p className="text-[10px] leading-relaxed text-charcoal-400">
              A premium Indian vegetarian dining experience in Chungi Near Lautan, Naraingarh, Haryana. We operate with strict hygiene principles and modern culinary designs.
            </p>
            <div className="flex flex-wrap gap-3 text-gold-400/60 pt-2 items-center">
              <a
                href="https://www.instagram.com/thesaranga.official/"
                aria-label="Instagram Profile"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-200 transition-colors flex items-center gap-1 bg-gold-950/40 border border-gold-500/15 px-2.5 py-1 rounded-lg"
              >
                <Sparkles size={11} className="text-gold-300" />
                <span className="text-[9px] font-sans font-bold">@thesaranga.official</span>
              </a>
              <a
                href="https://www.google.com/local/place/fid/0x390fa70006301e7f:0x59382993d9a47bb0/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3D8vq6vwxa6LOjwG1wXJKUnA%26cb_client%3Dlu.gallery.gps%26w%3D160%26h%3D106%26yaw%3D258.94928%26pitch%3D0%26thumbfov%3D100&ik=CAISFjh2cTZ2d3hhNkxPandHMXdYSktVbkE%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-200 transition-colors flex items-center gap-1 bg-gold-950/40 border border-gold-500/15 px-2.5 py-1 rounded-lg"
              >
                <Compass size={11} className="text-gold-300" />
                <span className="text-[9px] font-sans font-bold">Shop 360° Tour</span>
              </a>
            </div>
            {/* Quick Delivery Badges in footer too! */}
            <div className="flex gap-2.5 pt-1">
              <a
                href="https://www.zomato.com/ambala/the-saranga-naraingarh-locality/order"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[8px] tracking-widest font-sans uppercase font-black px-2 py-1 bg-[#E23744] hover:bg-[#cb2b37] text-white rounded transition-colors"
              >
                Zomato Desk
              </a>
              <a
                href="https://www.swiggy.com/city/naraingarh/the-saranga-lotton-chungi-rest1323017?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[8px] tracking-widest font-sans uppercase font-black px-2 py-1 bg-[#FC8019] hover:bg-[#e47212] text-white rounded transition-colors"
              >
                Swiggy Order
              </a>
            </div>
          </div>

          {/* Col 2: High SEO key links */}
          <div className="space-y-4">
            <h5 className="text-[10px] tracking-widest text-gold-400 font-bold uppercase font-sans">
              Culinary Corridors
            </h5>
            <ul className="space-y-2.5 text-xs text-charcoal-300">
              <li>
                <button
                  onClick={() => scrollToSection('menu')}
                  className="hover:text-gold-200 cursor-pointer text-left transition-colors"
                >
                  Pure Veg Starter Masterpieces
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('menu')}
                  className="hover:text-gold-200 cursor-pointer text-left transition-colors"
                >
                  Clay Clay-oven Tandoori Specialties
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('menu')}
                  className="hover:text-gold-200 cursor-pointer text-left transition-colors"
                >
                  Gourmet Paneer & Cream Gravies
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('menu')}
                  className="hover:text-gold-200 cursor-pointer text-left transition-colors"
                >
                  Authentic Chungi Wok Indo-Chinese
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Support links */}
          <div className="space-y-4">
            <h5 className="text-[10px] tracking-widest text-gold-400 font-bold uppercase font-sans">
              Guest Services
            </h5>
            <ul className="space-y-2.5 text-xs text-charcoal-300">
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="hover:text-gold-200 cursor-pointer text-left transition-colors"
                >
                  Our Pure Veg Tradition Heritage
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('reservations')}
                  className="hover:text-gold-200 cursor-pointer text-left transition-colors"
                >
                  Complicatary Table Sit Reservations
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('celebrations')}
                  className="hover:text-gold-200 cursor-pointer text-left transition-colors"
                >
                  Naraingarh Birthday & Anniversary Banquets
                </button>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-gold-200 cursor-pointer text-left transition-colors block"
                >
                  Bulk Outside Caterings
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified credentials & safety */}
          <div className="space-y-4">
            <h5 className="text-[10px] tracking-widest text-gold-400 font-bold uppercase font-sans">
              Trust & Safety Credentials
            </h5>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-charcoal-400 text-[10px] leading-relaxed">
                <ShieldCheck size={14} className="text-gold-400 shrink-0 mt-0.5" />
                <span>Operating with clean water purification filters and fresh morning inventory.</span>
              </div>
              <div className="flex items-start gap-2 text-charcoal-400 text-[10px] leading-relaxed">
                <UtensilsCrossed size={14} className="text-gold-400 shrink-0 mt-0.5" />
                <span>100% Guaranteed Pure Vegetarian separate prep lines verified.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Legal copyright bar block */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gold-300/10 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="text-[10px] text-charcoal-450">
            © 2026 The Saranga. All Rights Reserved. Culinary craft from Naraingarh Haryana 134203.
          </p>
          <div className="flex gap-4 text-[10px] text-charcoal-450">
            <span className="flex items-center gap-1">
              Made with <Heart size={10} className="text-red-500 fill-red-500" /> for Indian Hearts
            </span>
            <span>•</span>
            <span className="text-gold-400/60">Premium Restaurant in Naraingarh</span>
          </div>
        </div>

      </footer>

      {/* Floating back-to-top trigger and modals */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top-floating-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gold-400 hover:bg-gold-500 text-charcoal-950 shadow-xl cursor-pointer hover:-translate-y-1 transition-all"
            aria-label="Scroll Back To Top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOrderOnlineOpen && (
          <OrderOnlineModal isOpen={isOrderOnlineOpen} onClose={() => setIsOrderOnlineOpen(false)} />
        )}
      </AnimatePresence>

    </div>
  );
}
