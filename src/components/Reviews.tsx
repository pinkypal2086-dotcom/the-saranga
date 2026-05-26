/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Star, MessageSquare, Quote, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { REVIEWS_DATA } from '../data/reviews';

export default function Reviews() {
  const [activeReviewId, setActiveReviewId] = useState<string | null>(null);

  return (
    <section id="reviews" className="py-24 bg-radial-luxury text-gold-100 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title sections */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex justify-center items-center gap-1.5">
            <MessageSquare size={14} className="text-gold-400" />
            <span className="text-xs tracking-[0.4em] text-gold-400 font-sans uppercase font-bold">
              PATRONS’ CHRONICLES
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-gold-200 tracking-wide mt-2 font-medium">
            Voices of Satasfied Guests
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-charcoal-350 font-sans tracking-wide leading-relaxed">
            Discover why food enthusiasts, local family groups, and travelers from across Haryana rank The Saranga as their premier fine dining venue.
          </p>

          {/* Quick Average Board */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mt-6 rounded-full bg-gold-950/40 border border-gold-300/15">
            <div className="flex text-gold-400">
              <Star size={12} fill="currentColor" />
              <Star size={12} fill="currentColor" />
              <Star size={12} fill="currentColor" />
              <Star size={12} fill="currentColor" />
              <Star size={12} fill="currentColor" />
            </div>
            <span className="text-[10px] tracking-wider text-gold-200 mt-0.5 font-sans uppercase font-black">
              5.0 / 5.0 (280+ Reviews across Haryana)
            </span>
          </div>
        </div>

        {/* Reviews Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS_DATA.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseEnter={() => setActiveReviewId(rev.id)}
              onMouseLeave={() => setActiveReviewId(null)}
              className={`luxury-glass p-6 sm:p-8 rounded-3xl border relative transition-all duration-300 h-full flex flex-col justify-between ${
                activeReviewId === rev.id
                  ? 'border-gold-300 bg-gold-950/20 shadow-xl'
                  : 'border-gold-300/10'
              }`}
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-6 right-6 text-gold-400/10 pointer-events-none">
                <Quote size={50} />
              </div>

              <div>
                {/* Visual Gold Star rating */}
                <div className="flex text-gold-400 gap-1 mb-6">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} size={13} fill="currentColor" />
                  ))}
                </div>

                {/* Testimonial Quote text */}
                <p className="text-xs sm:text-sm text-gold-50/90 font-sans tracking-wide leading-relaxed italic mb-8">
                  “ {rev.text} ”
                </p>
              </div>

              {/* Author Signature segment */}
              <div className="border-t border-gold-300/10 pt-4 flex justify-between items-center bg-transparent">
                <div className="flex items-center gap-3">
                  {/* Decorative Initials Avatar */}
                  <div className="w-10 h-10 rounded-full font-serif font-black text-xs bg-gold-950 text-gold-300 border border-gold-400/20 flex justify-center items-center">
                    {rev.avatarText}
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif text-sm font-semibold text-gold-200">
                      {rev.author}
                    </h4>
                    <span className="text-[9px] text-charcoal-400 font-sans uppercase tracking-[0.1em]">
                      {rev.dineIn ? 'Verified Dine-In Host' : 'Verified Takeaway Guest'}
                    </span>
                  </div>
                </div>

                <span className="text-[9px] text-charcoal-400 font-sans">
                  {rev.date}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Patrons summary review button block */}
        <div className="mt-16 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-xs text-charcoal-400 font-sans">
            Visited us recently? We represent local hospitality and would love to hear about your experience!
          </p>
          <a
            href="mailto:pinkypal2086@gmail.com?subject=The%20Saranga%20Restaurant%20Review"
            className="px-6 py-3 border border-gold-300/20 hover:bg-gold-450 hover:text-charcoal-950 hover:border-gold-400 transition-all text-gold-300 text-xs font-sans tracking-widest uppercase rounded-full font-serif cursor-pointer"
          >
            Submit Feedback Direct To Managing Desk
          </a>
        </div>

      </div>
    </section>
  );
}
