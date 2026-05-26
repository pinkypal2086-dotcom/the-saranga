/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, MouseEvent } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data/gallery';

interface GalleryProps {
  onReserveTrigger: () => void;
}

export default function Gallery({ onReserveTrigger }: GalleryProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'ambience' | 'dishes' | 'celebrations'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'All Moments' },
    { id: 'ambience', name: 'Interior & Ambience' },
    { id: 'dishes', name: 'Plated Masterpieces' },
    { id: 'celebrations', name: 'Events & Celebrations' }
  ];

  // Filter items based on selected tab
  const filteredGallery = GALLERY_ITEMS.filter(
    (item) => activeTab === 'all' || item.category === activeTab
  );

  const openLightbox = (itemIndex: number) => {
    // Find absolute index in standard GALLERY_ITEMS array to navigate properly
    const clickedItem = filteredGallery[itemIndex];
    const absoluteIndex = GALLERY_ITEMS.findIndex((it) => it.id === clickedItem.id);
    if (absoluteIndex !== -1) {
      setLightboxIndex(absoluteIndex);
    }
  };

  const handlePrevSlide = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev! - 1));
    }
  };

  const handleNextSlide = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev! + 1));
    }
  };

  return (
    <section id="gallery" className="py-24 bg-charcoal-950 relative overflow-hidden">
      <div className="absolute top-[40%] right-0 w-[500px] h-[500px] rounded-full bg-gold-400/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Heading Title block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs tracking-[0.4em] text-gold-400 font-sans uppercase font-semibold">
            VISUAL AMBIENCE INDEX
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-gold-100 tracking-wide mt-2 font-medium">
            Moments at The Saranga
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-gold-50/70 font-sans tracking-wide leading-relaxed">
            Take a visual tour through our hand-finished furniture, live clay kitchens, and heartwarming celebrations hosting satisfied groups.
          </p>

          {/* Sorter tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as any)}
                className={`px-5 py-2 rounded-full text-xs font-sans uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                  activeTab === cat.id
                    ? 'bg-gold-400 text-charcoal-950 font-bold border border-gold-400'
                    : 'border border-gold-300/10 hover:border-gold-300/30 text-gold-300 hover:text-gold-100'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Grid Panel with beautiful image aspect ratios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(index)}
                className="relative group cursor-pointer overflow-hidden rounded-2xl border border-gold-300/10 h-72 block shadow-lg"
              >
                {/* Visual Cover Dimmer Layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 z-10" />
                
                {/* Scale Image */}
                <img
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                  referrerPolicy="no-referrer"
                />

                {/* Info Text overlays */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-5 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[8px] tracking-widest font-sans font-bold text-gold-400 uppercase bg-gold-950/60 inset-auto px-2 py-0.5 rounded border border-gold-400/20 w-fit block mb-2">
                    {item.category}
                  </span>
                  <p className="text-xs text-gold-50/90 font-serif leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                  
                  <div className="flex items-center gap-1.5 text-[10px] text-gold-300 font-sans tracking-wider uppercase mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 size={10} className="text-gold-400" />
                    Expand Vista
                  </div>
                </div>

                {/* Accent Corner details */}
                <div className="absolute inset-4 border border-gold-400/0 group-hover:border-gold-400/10 transition-all duration-300 pointer-events-none rounded-xl" />
              </motion.div>
            ))}

            {(activeTab === 'all' || activeTab === 'ambience') && (
              <motion.a
                href="https://www.google.com/local/place/fid/0x390fa70006301e7f:0x59382993d9a47bb0/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3D8vq6vwxa6LOjwG1wXJKUnA%26cb_client%3Dlu.gallery.gps%26w%3D160%26h%3D106%26yaw%3D258.94928%26pitch%3D0%26thumbfov%3D100&ik=CAISFjh2cTZ2d3hhNkxPandHMXdYSktVbkE%3D"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative group overflow-hidden rounded-2xl border border-gold-400/20 h-72 flex flex-col justify-between p-6 bg-gradient-to-tr from-charcoal-900 via-charcoal-950 to-gold-950/20 shadow-xl hover:border-gold-400/50 transition-all duration-300 text-left"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_80%)]" />
                
                <div className="flex justify-between items-start z-10 w-full">
                  <span className="text-[8px] tracking-widest font-sans font-bold text-amber-400 uppercase bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/20">
                    Live 360° Feature
                  </span>
                  <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" />
                </div>

                {/* Glowing Nav Circle */}
                <div className="w-20 h-20 rounded-full border border-gold-400/10 flex items-center justify-center bg-charcoal-950 shadow-inner group-hover:scale-105 transition-transform duration-500 mx-auto z-10">
                  <div className="absolute inset-0 rounded-full border border-dashed border-gold-400/25 animate-spin" style={{ animationDuration: '40s' }} />
                  <span className="font-serif text-lg text-gold-300">360°</span>
                </div>

                <div className="z-10 text-center w-full">
                  <h4 className="font-serif text-gold-150 text-sm tracking-wide uppercase">Shop Virtual Walk</h4>
                  <p className="text-[9px] text-charcoal-300 font-sans mt-1 leading-relaxed">
                    Interactive panorama deep inside our physical space.
                  </p>
                </div>
              </motion.a>
            )}
          </AnimatePresence>
        </div>

        {filteredGallery.length === 0 && !['all', 'ambience'].includes(activeTab) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 luxury-glass border border-gold-300/10 rounded-2xl max-w-xl mx-auto mt-6"
          >
            <span className="text-[10px] tracking-widest text-gold-400 font-mono uppercase block mb-2">Honest Photography Oath</span>
            <p className="text-xs text-charcoal-300 font-sans leading-relaxed px-6">
              We maintain absolute visual transparency and only load verified real pictures taken on-site at Near Chungi Lautan, Naraingarh. Authentic plate snapshots and celebration groups will be added directly.
            </p>
          </motion.div>
        )}

        {/* Built-In Premium Lightbox Slider View Mode */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 z-50 bg-charcoal-950/98 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
            >
              {/* Header block with close indicators */}
              <div className="flex justify-between items-center w-full max-w-7xl mx-auto border-b border-gold-300/10 pb-4">
                <div className="text-left">
                  <span className="text-[10px] tracking-widest uppercase font-black text-gold-400 block font-sans">
                    Vista Expanded View & Index
                  </span>
                  <h4 className="font-serif text-lg text-gold-100 uppercase tracking-wider mt-1">
                    {GALLERY_ITEMS[lightboxIndex].category} Suite
                  </h4>
                </div>
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 rounded-full border border-gold-300/20 bg-charcoal-900/60 hover:bg-gold-500 hover:text-charcoal-950 text-gold-300 transition-all duration-300 cursor-pointer"
                  aria-label="Close Lightbox"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Main Image viewport & buttons carousel */}
              <div className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-6">
                
                {/* Previous trigger */}
                <button
                  onClick={handlePrevSlide}
                  className="absolute left-0 sm:left-4 z-20 p-3 rounded-full border border-gold-300/10 bg-charcoal-900/80 text-gold-300 hover:text-charcoal-950 hover:bg-gold-400 transition-all cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={20} />
                </button>

                {/* Main animated image wrapper */}
                <div className="w-full max-h-[60vh] sm:max-h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl border border-gold-300/15 bg-charcoal-900/40 relative">
                  <motion.img
                    key={lightboxIndex}
                    src={GALLERY_ITEMS[lightboxIndex].url}
                    alt="Active slide preview"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-full max-h-[60vh] sm:max-h-[70vh] object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Next trigger */}
                <button
                  onClick={handleNextSlide}
                  className="absolute right-0 sm:right-4 z-20 p-3 rounded-full border border-gold-300/10 bg-charcoal-900/80 text-gold-300 hover:text-charcoal-950 hover:bg-gold-400 transition-all cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Footer controls & detail block */}
              <div className="w-full max-w-4xl mx-auto text-center space-y-4 pb-4">
                <p className="font-serif text-sm sm:text-lg text-gold-200 tracking-wide">
                  {GALLERY_ITEMS[lightboxIndex].caption}
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-xs font-sans">
                  <span className="text-charcoal-400 font-bold uppercase tracking-widest">
                    Image {lightboxIndex + 1} of {GALLERY_ITEMS.length}
                  </span>
                  
                  <div className="hidden sm:inline w-1 h-1 rounded-full bg-gold-400" />
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(null);
                      onReserveTrigger();
                    }}
                    className="px-5 py-2.5 rounded-full bg-gold-400 hover:bg-gold-500 text-charcoal-950 font-sans font-bold tracking-widest uppercase text-[10px] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Calendar size={12} />
                    Reserve Table at this ambience
                  </button>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
