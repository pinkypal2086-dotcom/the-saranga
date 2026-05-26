/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, ShoppingBag, Sparkles, Clock, ArrowRight, ShieldCheck, Heart, Flame } from 'lucide-react';
import { motion } from 'motion/react';

interface OrderOnlineModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderOnlineModal({ isOpen, onClose }: OrderOnlineModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-charcoal-950/80 backdrop-blur-md"
      />

      {/* Main Dialog container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 180 }}
        className="relative w-full max-w-2xl bg-gradient-to-b from-charcoal-900 to-charcoal-950 border border-gold-400/20 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden z-10 text-left"
      >
        {/* Glowing atmospheric circles for cosmic branding */}
        <div className="absolute top-0 left-1/4 w-40 h-40 rounded-full bg-red-500/5 blur-[50px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-40 h-40 rounded-full bg-orange-500/5 blur-[50px] translate-y-1/2" />

        {/* Header decoration */}
        <div className="flex justify-between items-start border-b border-gold-300/10 pb-4 mb-6">
          <div>
            <span className="text-[9px] tracking-[0.3em] text-gold-400 font-sans uppercase font-extrabold block">
              INSTANT FOOD DISPATCH
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-gold-150 font-bold mt-1">
              Select Your Delivery Channel
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full border border-gold-300/10 hover:bg-gold-400 hover:text-charcoal-950 transition-colors text-gold-300 cursor-pointer"
            aria-label="Close Order Dialog"
          >
            <X size={16} />
          </button>
        </div>

        {/* Honest note */}
        <p className="text-xs text-charcoal-300 font-sans leading-relaxed mb-6">
          Craving our rich tandoori grills, aromatic curries, or crispy breads? Order online via our verified listing channels in Naraingarh for fast home delivery.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* ZOMATO: PRIMARY FEATURED CHANNEL (Occupies 7/12th grid space) */}
          <div className="md:col-span-7 flex flex-col justify-between p-6 rounded-2xl bg-gradient-to-br from-[#E23744]/20 via-[#E23744]/5 to-transparent border-2 border-[#E23744]/50 relative overflow-hidden group">
            {/* Pulsing Highlight Corner Tag */}
            <div className="absolute top-0 right-0">
              <span className="inline-flex items-center gap-1.5 text-[8px] font-sans font-black tracking-widest text-[#E23744] uppercase bg-white border-l border-b border-[#E23744]/20 px-3 py-1 rounded-bl-xl shadow-sm animate-pulse">
                <Flame size={10} className="fill-[#E23744]" /> RECOMMENDED CHANNEL
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#E23744] flex items-center justify-center text-white font-black shadow-lg shadow-red-500/20">
                  <span className="font-serif text-lg">Z</span>
                </div>
                <div>
                  <h4 className="font-serif text-base text-white font-black tracking-wide">
                    Zomato Online Delivery
                  </h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                    <span className="text-[9px] font-sans text-green-400 font-bold uppercase tracking-wider">
                      Live Delivery Open
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 py-3">
                <div className="flex items-center gap-2 text-[11px] text-charcoal-250 font-sans">
                  <Clock size={12} className="text-gold-450 shrink-0" />
                  <span>Avg Delivery Time: <strong className="text-white">25-35 minutes</strong></span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-charcoal-250 font-sans">
                  <ShieldCheck size={12} className="text-gold-450 shrink-0" />
                  <span>Double sealed hygiene insulation packing</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-charcoal-250 font-sans">
                  <Sparkles size={12} className="text-gold-450 shrink-0" />
                  <span>All seasonal coupon codes available at check-out</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gold-300/5">
              <a
                href="https://www.zomato.com/ambala/the-saranga-naraingarh-locality/order"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#E23744] hover:bg-[#cb2b37] text-white text-xs font-sans tracking-widest font-black uppercase rounded-xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 group-hover:scale-[1.01]"
              >
                <ShoppingBag size={13} />
                Order on Zomato Now
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* SWIGGY: SUPPORTING ALTERNATIVE CHANNEL (Occupies 5/12th grid space) */}
          <div className="md:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-gradient-to-br from-[#FC8019]/10 via-transparent to-transparent border border-gold-300/10 group">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FC8019] flex items-center justify-center text-white font-black shadow-md shadow-orange-500/15">
                  <span className="font-serif text-sm">S</span>
                </div>
                <div>
                  <h4 className="font-serif text-sm text-gold-150 font-semibold tracking-wide">
                    Swiggy Order Mode
                  </h4>
                  <span className="text-[8px] font-sans text-charcoal-400 uppercase tracking-widest font-bold">
                    Alternative Desk
                  </span>
                </div>
              </div>

              <p className="text-[10px] text-charcoal-300 leading-relaxed font-sans mt-2">
                Standard delivery route via Swiggy ecosystem with real-time rider tracking and digital checkout.
              </p>

              <div className="space-y-1.5 text-[10px] text-charcoal-350 font-sans">
                <div className="flex items-center gap-1.5">
                  <Clock size={10} className="text-gold-400" />
                  <span>Standard dispatch</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Heart size={10} className="text-gold-400" />
                  <span>Fresh pure-veg lines</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href="https://www.swiggy.com/city/naraingarh/the-saranga-lotton-chungi-rest1323017?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 border border-[#FC8019]/40 hover:bg-[#FC8019]/10 text-gold-200 hover:text-white text-[10px] font-sans tracking-widest font-bold uppercase rounded-xl transition-all flex items-center justify-center gap-1"
              >
                Order via Swiggy
              </a>
            </div>
          </div>
        </div>

        {/* Call to takeaway option at bottom */}
        <div className="mt-6 pt-5 border-t border-gold-300/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[10px] text-charcoal-400 font-sans">
            Prefer direct non-agent takeaway orders?
          </span>
          <a
            href="tel:9350426533"
            className="text-[10px] tracking-widest font-sans font-bold uppercase text-gold-300 hover:text-gold-100 transition-colors flex items-center gap-1"
          >
            📞 Click to Call Desk: +91 93504 26533
          </a>
        </div>
      </motion.div>
    </div>
  );
}
