/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UtensilsCrossed, Award, Users, Heart, Flame } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      icon: <Award className="text-gold-400 w-8 h-8" />,
      title: 'Premium Quality, Fair Pricing',
      desc: 'Featuring a meticulously assembled menu with culinary standards matching high-end metros, yet maintained at moderate local tariffs.',
    },
    {
      icon: <UtensilsCrossed className="text-gold-400 w-8 h-8" />,
      title: '100% Pure Vegetarian',
      desc: 'Operating with strict pure-veg food rules, pristine cleanliness, separate utensils, and meticulously sourced cottage cheese & premium basmati grains.',
    },
    {
      icon: <Users className="text-gold-400 w-8 h-8" />,
      title: 'Elegant Family Gathering',
      desc: 'Our spacious table layouts, private dining segments, and gentle acoustic background create a highly celebrated spot for multi-generation family bonding.',
    },
    {
      icon: <Heart className="text-gold-400 w-8 h-8" />,
      title: 'Legendary Warm Service',
      desc: 'Experience pure hospitality customized for Indian hearts. From custom child-friendly spice adjustments to custom milestone celebrations, we serve memories.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-radial-luxury text-gold-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Authentic Restaurant Visual Display */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl border border-gold-400/20 shadow-2xl relative h-[450px] sm:h-[550px] group bg-charcoal-900">
              {/* Subtle ambient lighting layers */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent z-10 opacity-70" />
              
              <img
                src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAF2wINXPkLwxXEacooXSGoj5ZlD0arEPsbFrotxH1qOIbSKgAjfZTFsYLMCWgjoi8JelGIA6qGrU5_0zYjK1okR1kfvugxct0TP_cyr5B_ObsobxCdm10g_frioZqStMYoFycNNWh4EC47d=s1360-w1360-h1020-rw"
                alt="The Saranga Authentic Dining Ambience"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />

              {/* Gold framing accents */}
              <div className="absolute inset-4 border border-gold-400/10 rounded-2xl pointer-events-none z-20" />
              <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-gold-400/30 pointer-events-none z-20" />
              <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-gold-400/30 pointer-events-none z-20" />

              {/* Floating emblem stamp */}
              <div className="absolute bottom-8 left-8 z-20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-charcoal-950 border border-gold-400/30 flex items-center justify-center font-serif text-gold-300 text-xs font-black">
                  95
                </div>
                <div>
                  <span className="text-[8px] tracking-widest text-gold-400 font-mono uppercase font-bold block">Physical Landmark</span>
                  <p className="text-[10px] text-white font-sans font-medium">Naraingarh, Haryana</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Story Paragraph Elements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <p className="text-xs tracking-[0.4em] text-gold-400 uppercase font-sans font-semibold mb-2">
              DISCOVER OUR STORY
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-gold-200 tracking-wide font-medium leading-tight mb-6">
              A Symphony of Spices & <br />Pure Traditions
            </h2>

            <div className="space-y-4 text-sm tracking-wide text-gold-50/80 leading-relaxed font-sans">
              <p>
                Founded on the absolute core principle of <span className="text-gold-300 font-medium">uncompromised vegetarian refinement</span>, The Saranga Fine Indian Cuisine stands as the crowning jewel of Naraingarh’s dining scenery. We have carefully elevated daily dining from simple meals into a luxurious theatrical performance of heat, aromas, and soft acoustic hospitality.
              </p>
              <p>
                Our master chefs combine multi-generational secrets of grand slow-cooked gravies with modernized high-temperature clay oven bake methods. Every single component—from our freshly churned butter blocks to the hand-ground garam masala spice mixtures—is monitored for pristine hygiene.
              </p>
              <p>
                Whether you visit our prime location near Lautan Chungi, Naraingarh for an intimate romantic dinner, or request a sprawling custom banquet layout to celebrate milestone weddings and birthdays, we treat you with royal hospitality.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-b border-gold-300/10 py-6 mt-8">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-200">100%</p>
                <p className="text-[10px] text-gold-400 tracking-widest uppercase font-sans mt-1">Pure Vegetarian</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-200">5.0 / 5</p>
                <p className="text-[10px] text-gold-400 tracking-widest uppercase font-sans mt-1">Review Rating</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-200">10:30 PM</p>
                <p className="text-[10px] text-gold-400 tracking-widest uppercase font-sans mt-1">Daily Operations</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Brand Values Grid block */}
        <div className="border-t border-gold-300/10 pt-16 mt-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="font-serif text-2xl sm:text-3xl text-gold-200 tracking-wide">
              The Tenets of Fine Dining at Chungi, Naraingarh
            </h3>
            <p className="text-xs text-charcoal-400 tracking-widest uppercase font-sans mt-2">
              Why our guests regard us as the absolute premier choice
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-charcoal-900/50 border border-gold-300/5 hover:border-gold-300/20 transition-all duration-300 flex flex-col items-start gap-4 hover:-translate-y-1"
              >
                <div className="p-3 bg-gold-950/40 rounded-xl border border-gold-400/10">
                  {v.icon}
                </div>
                <h4 className="font-serif text-lg text-gold-200 font-medium tracking-wide">
                  {v.title}
                </h4>
                <p className="text-xs text-gold-50/70 font-sans tracking-wide leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
