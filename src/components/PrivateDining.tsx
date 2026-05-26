/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, Sparkles, Cake, HelpCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface PrivateDiningProps {
  onReserveTrigger: () => void;
}

export default function PrivateDining({ onReserveTrigger }: PrivateDiningProps) {
  const customCelebrations = [
    {
      title: 'Milestone Birthdays & Anniversaries',
      capacity: 'Seating up to 45 guests',
      benefits: 'Custom balloon/rose petal stage decoration, visual cold-fire entries, and sweet menu customization options.',
      image: ''
    },
    {
      title: 'Grand Family Reunion Feasts',
      capacity: 'Seating up to 60 guests',
      benefits: 'Joint long-grid table setups, child-safe separation partitions, child highchairs, and special Unlimited Feast Thali options.',
      image: ''
    },
    {
      title: 'Elite Corporate Banquets & Lunches',
      capacity: 'Seating up to 35 guests',
      benefits: 'Silent acoustic environment, discrete high-speed WiFi, specific dry-spiced Chinese platters, and quick-billing systems.',
      image: ''
    }
  ];

  return (
    <section id="celebrations" className="py-24 bg-charcoal-950 text-gold-100 relative overflow-hidden">
      <div className="absolute top-[30%] left-0 w-80 h-80 rounded-full bg-gold-400/5 blur-3xl" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Title header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-end">
          <div className="lg:col-span-8 space-y-3">
            <span className="text-xs tracking-[0.4em] text-gold-400 font-sans uppercase font-bold block">
              EXCLUSIVE ROOM SERVICES
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-gold-200 tracking-wide font-medium">
              Private Dinings & Family Milestones
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm text-charcoal-300 font-sans tracking-wide leading-relaxed">
              At The Saranga, we regularly turn standard get-togethers into unforgettable regal histories. Our dedicated staff designs customized menus, table setups, and visual themes.
            </p>
          </div>
        </div>

        {/* Celebrations Grid tiles with hover zoom */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {customCelebrations.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="luxury-glass border border-gold-300/10 rounded-3xl overflow-hidden flex flex-col justify-between group shadow-xl hover:border-gold-300/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Custom Decorative Pure-CSS banner to remove stock photography */}
                <div className="h-56 relative overflow-hidden bg-gradient-to-tr from-charcoal-900 via-charcoal-950 to-gold-950/20 flex items-center justify-center border-b border-gold-300/10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_80%)]" />
                  
                  {/* Glowing Icon Sphere */}
                  <div className="relative w-24 h-24 rounded-full border border-gold-400/10 flex items-center justify-center bg-charcoal-950 shadow-inner group-hover:scale-105 transition-all duration-500">
                    <div className="absolute inset-0 rounded-full border border-dashed border-gold-400/20 animate-spin" style={{ animationDuration: '60s' }} />
                    {idx === 0 ? (
                      <Cake size={32} className="text-gold-400 animate-pulse" />
                    ) : idx === 1 ? (
                      <Users size={32} className="text-gold-400 animate-pulse" />
                    ) : (
                      <Sparkles size={32} className="text-gold-400 animate-pulse" />
                    )}
                  </div>

                  {/* Floating badging */}
                  <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded bg-charcoal-950/80 border border-gold-400/35 text-[9px] font-sans font-bold text-gold-200 uppercase tracking-widest flex items-center gap-1">
                    <Users size={11} className="text-gold-400" />
                    {item.capacity}
                  </span>
                </div>

                {/* Text statistics body */}
                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-xl text-gold-200 font-medium tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gold-50/70 font-sans tracking-wide leading-relaxed">
                    {item.benefits}
                  </p>
                </div>
              </div>

              {/* Action feet */}
              <div className="p-6 border-t border-gold-300/5 mt-2 flex justify-between items-center bg-charcoal-900/10">
                <span className="text-[10px] tracking-widest font-sans font-black text-gold-400 uppercase">
                  Fully Customized Menu
                </span>
                
                <button
                  onClick={onReserveTrigger}
                  className="p-2.5 rounded-full bg-gold-400/10 hover:bg-gold-400 text-gold-400 hover:text-charcoal-950 border border-gold-400/30 transition-all group-hover:translate-x-1 duration-200 cursor-pointer"
                  title="Make Group Booking"
                >
                  <ArrowRight size={13} />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Visual Callout Board */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="luxury-glass border border-gold-300/15 rounded-3xl p-8 mt-16 relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8"
        >
          {/* Subtle gold line accent */}
          <div className="absolute top-0 left-0 bottom-0 w-[4px] bg-gold-400" />
          
          <div className="space-y-2 text-left">
            <div className="flex items-center gap-1 text-gold-300">
              <Sparkles size={14} className="text-gold-400 animate-pulse" />
              <h4 className="font-serif text-lg text-gold-100 font-bold uppercase tracking-wider">
                Exclusive Pure-Veg Catering Operations
              </h4>
            </div>
            <p className="text-xs text-charcoal-350 font-sans max-w-2xl leading-relaxed">
              We also undertake bulk outdoor food supplies and buffet setups for off-site corporate, religious, and family events around Naraingarh, Haryana. Our kitchen ensures strict pure vegetarian procedures from sorting to direct assembly.
            </p>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <a
              href="tel:9113006519"
              className="w-full md:w-auto text-center px-6 py-3 border border-gold-400/20 hover:bg-gold-400/10 text-gold-300 text-xs tracking-widest uppercase font-sans rounded-xl transition-all font-semibold"
            >
              Dial Catering Head
            </a>
            <button
              onClick={onReserveTrigger}
              className="w-full md:w-auto text-center px-6 py-3 bg-gold-400 hover:bg-gold-500 text-charcoal-950 text-xs tracking-widest uppercase font-sans font-bold rounded-xl transition-all shadow-md cursor-pointer"
            >
              Request Custom Room
            </button>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
