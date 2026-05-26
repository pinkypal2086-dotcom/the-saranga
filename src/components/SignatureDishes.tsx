/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, Utensils, Flame, Award, Coffee } from 'lucide-react';
import { motion } from 'motion/react';

interface SignatureProps {
  onReserveTrigger: () => void;
}

export default function SignatureDishes({ onReserveTrigger }: SignatureProps) {
  const masterSignatureDishes = [
    {
      id: 'sig-paneer',
      name: 'Signature Paneer Tikka Deluxe',
      subtitle: 'Charcoal Hearth Roasted',
      image: '',
      description: 'Slowly baked in the deep clay tandoor. Plump tender cubes of fresh cottage cheese, heavily marinaded with rich cashewnut pulp, mustard greens extract, and home-beaten yoghurt. Plated with customized mint espuma and visual gold-flakes.',
      tastingNotes: 'Velvety textures with distinct smoke ring, hints of cardamoms and sweet nutty-spice undertones.',
      pairing: 'Butter Naan or Cold Saffron Kesar Lassi',
      spiceLevel: 'Mild-Medium',
      awards: 'Voted #1 Best Starters in Naraingarh Haryana'
    },
    {
      id: 'sig-soya',
      name: 'Aromatic Malai Soya Chaap',
      subtitle: 'Spit-fired artisan craft',
      image: '',
      description: 'Imported high-protein soy strands rolled and double-marinated. First with Himalayan rock salt and zesty lemon-ginger oil, second with clotted cream, white pepper shards, and shredded coriander stalks, roasted intensely over embers.',
      tastingNotes: 'Extremely soft, melts instantly, with a pleasant tanginess of lemon and strong buttery-cream layers.',
      pairing: 'Crispy Rumali Roti & mint green chili dips',
      spiceLevel: 'Mild Creamy',
      awards: 'Authentic Punjabi Signature standard'
    },
    {
      id: 'sig-dal',
      name: 'Slow-Cooked Royal Dal Makhani',
      subtitle: 'The 18-Hour Simmer Standard',
      image: '',
      description: 'Choice black urad lentils steeped overnight with Kashmiri red bean strains, cooked in the tandoor embers continuously for 18 hours until the starches turn entirely velvety, then tempered with hand-churned fresh dairy butter.',
      tastingNotes: 'Incredibly thick, deep caramelized tomato notes, and smoky background aroma.',
      pairing: 'Tandoori Garlic Naan & Jeera Basmati Pulao',
      spiceLevel: 'Subtle-Mild Spiced',
      awards: 'Signature Heritage recipe'
    }
  ];

  return (
    <section id="signatures" className="py-24 bg-radial-luxury relative overflow-hidden">
      {/* Visual separators */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title details */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex justify-center items-center gap-1">
            <Sparkles size={14} className="text-gold-400" />
            <span className="text-xs tracking-[0.4em] text-gold-400 font-sans uppercase font-bold">
              CHEF’S CHEST OF MASTERPIECES
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-gold-200 tracking-wide mt-2 font-medium">
            The Signature Selections
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-charcoal-300 font-sans tracking-wide leading-relaxed">
            Reserved for epicureans. These recipes represent months of trial and represents the highest execution of pure vegetarian artistry in Chungi, Naraingarh.
          </p>
        </div>

        {/* Large alternate layout list for signature item tiles */}
        <div className="space-y-24">
          {masterSignatureDishes.map((dish, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                
                {/* Image panel columns */}
                <div className={`col-span-1 lg:col-span-6 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                  <div className="relative group overflow-hidden rounded-3xl border border-gold-300/15 shadow-2xl">
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-950/80 to-transparent z-10 p-6 pointer-events-none">
                      <span className="text-[10px] tracking-widest font-sans font-bold uppercase text-gold-400 block">
                        {dish.subtitle}
                      </span>
                      <h4 className="font-serif text-xl text-gold-100 mt-1 uppercase tracking-wide">
                        {dish.name}
                      </h4>
                    </div>
                    {/* Golden accent corners */}
                    <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-gold-400/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-gold-400/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    
                    {/* Highly polished, luxurious pure-CSS crest to remove stock photography */}
                    <div className="w-full h-[320px] sm:h-[400px] bg-gradient-to-tr from-charcoal-900 via-charcoal-950 to-gold-950/20 relative flex flex-col items-center justify-center p-8 group-hover:scale-[1.01] transition-transform duration-700 overflow-hidden">
                      {/* Atmospheric backing elements */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,rgba(13,13,13,1)_85%)]" />
                      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                      
                      {/* Glowing ambient ring */}
                      <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-gold-400/10 flex items-center justify-center relative shadow-3xl">
                        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03)_0%,transparent_70%)]" />
                        <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-gold-400/20 flex items-center justify-center relative">
                          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-2 border-dashed border-gold-400/15 animate-spin" style={{ animationDuration: '40s' }} />
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="font-serif text-3xl sm:text-4xl text-gold-300 font-extralight tracking-widest leading-none">
                              {dish.id === 'sig-paneer' ? 'SP' : dish.id === 'sig-soya' ? 'AS' : 'RD'}
                            </span>
                            <span className="text-[7px] tracking-[0.3em] font-sans font-bold text-gold-400 uppercase mt-2">
                              CULINARY ART
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Spark indicator badge */}
                      <div className="absolute top-6 right-6">
                        {dish.id === 'sig-paneer' ? (
                          <Flame size={16} className="text-amber-400 animate-pulse" />
                        ) : dish.id === 'sig-soya' ? (
                          <Sparkles size={16} className="text-gold-400 animate-pulse" />
                        ) : (
                          <Award size={16} className="text-gold-300 animate-pulse" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Narrative column details */}
                <div className={`col-span-1 lg:col-span-6 ${isEven ? 'order-2' : 'order-2 lg:order-1'} space-y-6`}>
                  
                  {/* Category badging */}
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-gold-950/40 border border-gold-500/20 text-[9px] font-sans tracking-widest uppercase font-bold text-gold-300 flex items-center gap-1">
                      <Award size={10} />
                      {dish.awards}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-gold-200 tracking-wide font-medium">
                    {dish.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-gold-50/80 font-sans tracking-wide leading-relaxed">
                    {dish.description}
                  </p>

                  {/* Highlight boxes */}
                  <div className="p-5 rounded-2xl bg-charcoal-900/50 border border-gold-300/10 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <Utensils size={13} className="text-gold-400" />
                      <p className="text-xs text-gold-200 font-sans font-medium tracking-wide">
                        <span className="text-gold-400 uppercase tracking-widest text-[9px] font-bold block">Tasting Highlights / Feel</span>
                        {dish.tastingNotes}
                      </p>
                    </div>
                    
                    <div className="border-t border-gold-300/5 pt-2 flex justify-between gap-4">
                      <div className="flex items-center gap-1.5">
                        <Coffee size={12} className="text-gold-400" />
                        <span className="text-[10px] text-charcoal-300 font-sans">
                          Pairing: <strong className="text-gold-200">{dish.pairing}</strong>
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Flame size={12} className="text-red-500" />
                        <span className="text-[10px] text-charcoal-300 font-sans">
                          Heat: <strong className="text-red-400">{dish.spiceLevel}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-sans">
                    <button
                      onClick={onReserveTrigger}
                      className="px-6 py-3 rounded-full bg-gold-400 hover:bg-gold-500 hover:text-charcoal-950 transition-all font-semibold font-sans tracking-widest uppercase text-[10px] text-charcoal-950 cursor-pointer"
                    >
                      Book Table to Taste
                    </button>
                    <a
                      href={`tel:9350426533`}
                      className="text-gold-300 hover:text-gold-100 transition-colors uppercase tracking-widest font-black text-[10px] flex items-center gap-1"
                    >
                      Takeaway Call
                    </a>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
