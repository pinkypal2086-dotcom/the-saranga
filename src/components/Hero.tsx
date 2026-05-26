/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Calendar, Phone, MapPin, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onMenuTrigger: () => void;
  onReserveTrigger: () => void;
  onOrderOnlineTrigger: () => void;
}

export default function Hero({ onMenuTrigger, onReserveTrigger, onOrderOnlineTrigger }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-charcoal-950 overflow-hidden pt-20"
    >
      {/* Background Graphic Overlay with their real-life luxury shop interior */}
      <div className="absolute inset-0 z-0 bg-charcoal-950">
        {/* Live Shop Image loaded from Google's database */}
        <img
          src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAENAkEScTutSgsPnZhPyJ-AicYGraJS0_omDs7Un9TSZaIVw_LjNTdmLw01UX4CvD_zVTIjefXM-9he0QOsNRLnfh3CKSulGgC5kIlrO8_5k2qb6Rfn_KTbO99uXdUGS1uHjStSaJ0QMLwO=s1360-w1360-h1020-rw"
          alt="The Saranga Luxury Interior"
          className="w-full h-full object-cover scale-[1.01] opacity-[0.38] mix-blend-luminosity filter brightness-[0.7] contrast-[1.05]"
          referrerPolicy="no-referrer"
        />
        
        {/* Deep luxury radial background glows overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1)_0%,rgba(13,13,13,0.95)_85%)]" />
        
        {/* Subtle, premium gold geometric vector accents/grid lines for spatial depth */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        
        {/* Soft, beautiful floating atmospheric orbs */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-gold-500/5 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-gold-600/5 blur-[150px] animate-pulse" style={{ animationDuration: '6s' }} />
        
        {/* Dark edge vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/50" />
      </div>

      {/* Hero Content Panel */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-8 sm:mt-12">
        {/* Subtle Luxury Header / Accent Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-300/20 bg-gold-950/20 mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
          <span className="text-[10px] tracking-[0.4em] text-gold-200 font-sans uppercase font-medium">
            FINE INDIAN CUISINE • PURE VEG
          </span>
        </motion.div>

        {/* Cinematic Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl text-gold-100 tracking-wide leading-tight sm:leading-none max-w-4xl mx-auto"
        >
          Where Fine <span className="text-gold-300 italic">Indian Dining</span> Becomes an Experience
        </motion.h1>

        {/* Refined Brand Sub-paragraph */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-6 md:mt-8 text-sm sm:text-base md:text-lg text-gold-50/80 font-sans tracking-wide max-w-2xl mx-auto leading-relaxed"
        >
          Presenting <span className="text-gold-300 font-semibold">The Saranga</span>, Naraingarh’s premier fine-dining destination. Explore a masterpiece collection of smoky tandoori skewers, rich butter paneer specialties, artisan soya chaap, and authentic Indo-Chinese favorites, prepared under strict pure-vegetarian traditions.
        </motion.p>

        {/* Call to Actions Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 sm:mt-12 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 max-w-3xl mx-auto"
        >
          {/* Primary Action - Order Online */}
          <button
            id="hero-order-online-btn"
            onClick={onOrderOnlineTrigger}
            className="w-full sm:w-auto px-8 py-4 bg-[#E23744] hover:bg-[#cb2b37] text-white font-sans font-extrabold text-xs tracking-widest uppercase rounded-full shadow-lg shadow-red-500/20 hover:shadow-red-500/35 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer border border-red-500/20"
          >
            <ShoppingBag size={14} className="animate-pulse" />
            Order Online
          </button>

          {/* Main Action - Reserve */}
          <button
            id="hero-book-btn"
            onClick={onReserveTrigger}
            className="w-full sm:w-auto px-8 py-4 bg-gold-400 hover:bg-gold-500 text-charcoal-950 font-sans font-semibold text-xs tracking-widest uppercase rounded-full shadow-lg hover:shadow-gold-400/20 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar size={14} />
            Reserve a Table
          </button>

          {/* Secondary Action - Menu */}
          <button
            id="hero-menu-btn"
            onClick={onMenuTrigger}
            className="w-full sm:w-auto px-8 py-4 bg-charcoal-950/80 hover:bg-gold-400 hover:text-charcoal-950 text-gold-100 font-sans font-semibold text-xs tracking-widest uppercase rounded-full border border-gold-300/30 shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore Menu</span>
            <ArrowRight size={14} className="hover:translate-x-1 transition-transform" />
          </button>

          {/* Dialing Quick Contact */}
          <a
            id="hero-call-btn"
            href="tel:9350426533"
            className="w-full sm:w-auto px-6 py-4 luxury-glass hover:bg-gold-300/10 text-gold-300 font-sans font-medium text-xs tracking-widest uppercase rounded-full border border-gold-400/20 transition-all flex items-center justify-center gap-2"
          >
            <Phone size={14} />
            Call Now
          </a>

          {/* Get Directions */}
          <a
            id="hero-map-btn"
            href="https://maps.google.com/?q=The+Saranga+Near+Chungi+Lautan+Naraingarh+Haryana+134203"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-4 bg-charcoal-950/30 text-gold-300/80 hover:text-gold-200 font-sans text-xs tracking-widest uppercase rounded-full transition-all flex items-center justify-center gap-2"
          >
            <MapPin size={14} />
            Directions
          </a>
        </motion.div>

        {/* Mini SEO / Credential Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-gold-300/10 text-left"
        >
          <div>
            <p className="text-[10px] tracking-widest uppercase font-serif text-gold-400">Atmosphere</p>
            <p className="text-xs sm:text-sm text-gold-100/90 font-sans mt-1">Premium & Warm Family Dining</p>
          </div>
          <div>
            <p className="text-[10px] tracking-widest uppercase font-serif text-gold-400">Diet Identity</p>
            <p className="text-xs sm:text-sm text-gold-100/90 font-sans mt-1">100% Pure Vegetarian</p>
          </div>
          <div>
            <p className="text-[10px] tracking-widest uppercase font-serif text-gold-400">Reputation</p>
            <p className="text-xs sm:text-sm text-gold-100/90 font-sans mt-1">5/5 Star on PinPointly</p>
          </div>
          <div>
            <p className="text-[10px] tracking-widest uppercase font-serif text-gold-400">Vibe & Pricing</p>
            <p className="text-xs sm:text-sm text-gold-100/90 font-sans mt-1">Moderate Luxury (open to 10:30 PM)</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
