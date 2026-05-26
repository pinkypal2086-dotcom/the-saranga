/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { Search, Flame, Award, Heart, ShoppingBag, SlidersHorizontal, ArrowUpDown, Coffee, UtensilsCrossed, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { MenuItem } from '../types';

interface MenuProps {
  onOrderOnlineTrigger: () => void;
}

export default function Menu({ onOrderOnlineTrigger }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSignatureOnly, setFilterSignatureOnly] = useState(false);
  const [filterSpicyOnly, setFilterSpicyOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [orderBasket, setOrderBasket] = useState<Record<string, number>>({});
  const [favorites, setFavorites] = useState<string[]>([]);

  // Toggle favorite flags
  const toggleFavorite = (itemId: string) => {
    setFavorites((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  // Add to local takeaway order tray helper
  const updateTrayQty = (itemId: string, increment: number) => {
    setOrderBasket((prev) => {
      const current = prev[itemId] || 0;
      const next = current + increment;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const clearBasket = () => setOrderBasket({});

  // Compute calculated basket pricing summary
  const basketCalculated = useMemo(() => {
    let itemsCount = 0;
    let totalPrice = 0;
    const itemsList: { item: MenuItem; qty: number }[] = [];

    Object.entries(orderBasket).forEach(([id, qtyVal]) => {
      const qty = Number(qtyVal);
      const found = MENU_ITEMS.find((item) => item.id === id);
      if (found) {
        itemsCount += qty;
        totalPrice += found.price * qty;
        itemsList.push({ item: found, qty });
      }
    });

    return { itemsCount, totalPrice, itemsList };
  }, [orderBasket]);

  // Filter and sort items dynamically
  const filteredSortedItems = useMemo(() => {
    // 1. Filter category
    let items = MENU_ITEMS;
    if (activeCategory !== 'all') {
      items = items.filter((item) => item.category === activeCategory);
    }

    // 2. Filter search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          (item.tags && item.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    // 3. Filter flags
    if (filterSignatureOnly) {
      items = items.filter((item) => item.isSignature);
    }
    if (filterSpicyOnly) {
      items = items.filter((item) => item.isSpicy);
    }

    // 4. Sort
    if (sortBy === 'price-asc') {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      items = [...items].sort((a, b) => b.price - a.price);
    }

    return items;
  }, [activeCategory, searchQuery, filterSignatureOnly, filterSpicyOnly, sortBy]);

  return (
    <section id="menu" className="py-24 bg-charcoal-950 relative min-h-screen">
      {/* Decorative Golden Ambient Back-Glow */}
      <div className="absolute top-[20%] left-0 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="absolute bottom-[20%] right-0 w-96 h-96 rounded-full bg-gold-400/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs tracking-[0.4em] text-gold-400 font-sans uppercase font-semibold">
            THE ROYAL TARANGA CARD
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-gold-100 tracking-wide mt-2 font-medium">
            Explore Our Culinary Masterpiece
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-gold-50/70 font-sans tracking-wide max-w-xl mx-auto leading-relaxed">
            Every dish is prepared using fresh dairy, fine organic spices, and pure cotton-seed oils, satisfying both safety, health, and gourmet expectations.
          </p>
          
          {/* Direct delivery badges and Online Selection trigger */}
          <div className="mt-8 p-6 max-w-xl mx-auto rounded-3xl border border-gold-400/20 bg-gradient-to-br from-charcoal-900 to-charcoal-950 relative overflow-hidden shadow-xl">
            {/* Ambient gold glow decoration */}
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-gold-450/5 blur-xl -translate-y-1/2 translate-x-1/2" />
            
            <span className="text-[9px] tracking-[0.2em] text-gold-400 font-sans uppercase font-black block mb-2">
              INSTANT FOOD DELIVERY & DESPATCH
            </span>
            
            <button
              id="menu-order-online-trigger"
              onClick={onOrderOnlineTrigger}
              className="w-full py-3.5 bg-[#E23744] hover:bg-[#cb2b37] text-white text-xs font-sans tracking-widest font-black uppercase rounded-2xl transition-all shadow-lg shadow-red-500/10 flex items-center justify-center gap-2 cursor-pointer border border-red-500/20 hover:scale-[1.01]"
            >
              <ShoppingBag size={14} className="animate-pulse" />
              Order Online Instantly
            </button>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10px] text-charcoal-300 font-sans border-t border-gold-300/10 pt-3">
              <span>Primary Channel: <strong className="text-red-400">Zomato</strong></span>
              <span className="text-charcoal-450">•</span>
              <span>Alternative: <strong className="text-orange-400">Swiggy</strong></span>
            </div>
          </div>
        </div>

        {/* Widescreen Interactive Controls Board */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Controls left column - Search & Multi Filters */}
          <div className="lg:col-span-1 space-y-6">
            <div className="luxury-glass p-6 rounded-2xl border border-gold-300/10 space-y-6">
              
              {/* Search Box */}
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest text-gold-400 uppercase font-sans font-semibold">
                  Search Creations
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Paneer, Tandoor, Momos..."
                    className="w-full bg-charcoal-900 border border-gold-300/15 focus:border-gold-400 focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-xs text-gold-50 font-sans placeholder-charcoal-500 transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-gold-300 text-xs"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              {/* Tag Quick Toggles */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-gold-300/10 pb-2">
                  <SlidersHorizontal size={12} className="text-gold-400" />
                  <span className="text-[10px] tracking-widest text-gold-400 uppercase font-sans font-semibold">
                    Filter Options
                  </span>
                </div>
                
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={filterSignatureOnly}
                      onChange={(e) => setFilterSignatureOnly(e.target.checked)}
                      className="rounded border-gold-300/20 bg-charcoal-900 text-gold-400 focus:ring-0 focus:ring-offset-0 w-4 h-4 accent-gold-500"
                    />
                    <span className="text-xs text-gold-200 group-hover:text-gold-100 transition-colors flex items-center gap-1.5 font-sans">
                      <Award size={13} className="text-gold-400" />
                      Chef’s Signatures
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={filterSpicyOnly}
                      onChange={(e) => setFilterSpicyOnly(e.target.checked)}
                      className="rounded border-gold-300/20 bg-charcoal-900 text-gold-400 focus:ring-0 focus:ring-offset-0 w-4 h-4 accent-gold-500"
                    />
                    <span className="text-xs text-gold-200 group-hover:text-gold-100 transition-colors flex items-center gap-1.5 font-sans">
                      <Flame size={13} className="text-gold-400" />
                      Traditional Spicy
                    </span>
                  </label>
                </div>
              </div>

              {/* Sorting Board */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 border-b border-gold-300/10 pb-2">
                  <ArrowUpDown size={12} className="text-gold-400" />
                  <span className="text-[10px] tracking-widest text-gold-400 uppercase font-sans font-semibold">
                    Sort Pricing
                  </span>
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full bg-charcoal-900 border border-gold-300/15 focus:border-gold-400 focus:outline-none rounded-xl px-3 py-2.5 text-xs text-gold-100 font-sans transition-all accent-charcoal-900"
                >
                  <option value="default">Chef's Recommended Arrangement</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>

            </div>
          </div>

          {/* Right Main Panel - Category Tabs and Food Cards */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Horizontal Scrollable Categories Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-sans uppercase tracking-widest whitespace-nowrap transition-all duration-300 cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-gold-400 text-charcoal-950 font-bold shadow-lg shadow-gold-400/25 border border-gold-400'
                      : 'border border-gold-300/10 hover:border-gold-300/30 text-gold-200 hover:text-gold-50'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Dynamic Search / Result Headers */}
            <div className="flex justify-between items-center text-xs text-charcoal-400 font-sans border-b border-gold-300/10 pb-4">
              <p>Showing <span className="text-gold-300 font-semibold">{filteredSortedItems.length}</span> creations</p>
              {(searchQuery || filterSignatureOnly || filterSpicyOnly || sortBy !== 'default') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setFilterSignatureOnly(false);
                    setFilterSpicyOnly(false);
                    setSortBy('default');
                  }}
                  className="text-gold-400 hover:text-gold-200 transition-colors uppercase tracking-widest font-black"
                >
                  Clear Active Filters
                </button>
              )}
            </div>

            {/* Grid display of Filtered Items */}
            {filteredSortedItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 p-8 border border-dashed border-gold-300/10 rounded-2xl bg-charcoal-900/10"
              >
                <Search size={36} className="text-gold-400/30 mx-auto mb-4" />
                <h4 className="font-serif text-lg text-gold-300 font-medium">No Culinary Masterpieces Found</h4>
                <p className="text-xs text-charcoal-400 font-sans mt-2 max-w-sm mx-auto">
                  We couldn't find items matches your current filter combination. Tap clear to explore back our standard menu.
                </p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredSortedItems.map((item) => {
                    const countInTray = orderBasket[item.id] || 0;
                    return (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="luxury-glass rounded-2xl border border-gold-300/10 p-6 hover:border-gold-300/30 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                      >
                        <div>
                          {/* Card Top Row - Badges & Favorites pin */}
                          <div className="flex items-center justify-between gap-2 mb-4">
                            <div className="flex flex-wrap gap-1.5">
                              {item.isSignature && (
                                <span className="bg-gold-400/10 text-gold-300 border border-gold-400/20 px-2.5 py-0.5 rounded-md text-[9px] font-sans font-semibold uppercase tracking-widest flex items-center gap-1">
                                  <Award size={10} />
                                  SIGNATURE
                                </span>
                              )}
                              {item.isSpicy && (
                                <span className="bg-red-500/10 text-red-400 border border-red-500/15 px-2.5 py-0.5 rounded-md text-[9px] font-sans font-semibold uppercase tracking-widest flex items-center gap-1">
                                  <Flame size={10} />
                                  SPICY
                                </span>
                              )}
                            </div>

                            <button
                              onClick={() => toggleFavorite(item.id)}
                              className="p-1.5 rounded-full bg-charcoal-900/40 border border-gold-300/10 hover:bg-charcoal-950 text-gold-300 hover:text-red-500 transition-colors shadow-sm cursor-pointer"
                            >
                              <Heart
                                size={12}
                                fill={favorites.includes(item.id) ? '#ef4444' : 'none'}
                                stroke={favorites.includes(item.id) ? '#ef4444' : 'currentColor'}
                              />
                            </button>
                          </div>

                          {/* Item Heading and Price */}
                          <div className="flex justify-between items-start gap-3">
                            <h3 className="font-serif text-lg text-gold-100 font-semibold tracking-wide h-12 line-clamp-2">
                              {item.name}
                            </h3>
                            <span className="font-serif text-base text-gold-300 font-semibold whitespace-nowrap">
                              ₹{item.price}
                            </span>
                          </div>

                          <p className="text-xs text-charcoal-300/95 font-sans tracking-wide leading-relaxed mt-2.5 line-clamp-3">
                            {item.description}
                          </p>
                        </div>

                        {/* Interactive Quantity Selection Trays */}
                        <div className="border-t border-gold-300/5 pt-4 mt-6 flex items-center justify-between">
                          <span className="text-[10px] text-gold-400 font-sans font-medium uppercase tracking-wider">
                            {item.tags?.[0] || 'Tandoor Specialty'}
                          </span>

                          {countInTray > 0 ? (
                            <div className="flex items-center gap-3 bg-gold-950/40 border border-gold-400/20 px-2.5 py-1 rounded-full text-gold-100">
                              <button
                                onClick={() => updateTrayQty(item.id, -1)}
                                className="w-5 h-5 flex justify-center items-center text-xs font-black cursor-pointer hover:text-gold-300"
                              >
                                -
                              </button>
                              <span className="text-xs font-bold font-sans w-4 text-center">
                                {countInTray}
                              </span>
                              <button
                                onClick={() => updateTrayQty(item.id, 1)}
                                className="w-5 h-5 flex justify-center items-center text-xs font-black cursor-pointer hover:text-gold-300"
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => updateTrayQty(item.id, 1)}
                              className="px-4 py-1.5 rounded-full border border-gold-400/30 hover:bg-gold-400 hover:text-charcoal-950 hover:border-gold-400 transition-all text-gold-200 text-xs font-sans tracking-wider uppercase flex items-center gap-1.5 cursor-pointer"
                            >
                              <span>Add</span>
                              <span className="font-normal font-sans opacity-70">+</span>
                            </button>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

            {/* Sticky Interactive Order Drawer for high-end feel */}
            {basketCalculated.itemsCount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="luxury-glass border border-gold-300/20 rounded-2xl p-6 shadow-2xl relative overflow-hidden"
              >
                {/* Thin top glow lines */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-600 via-gold-200 to-gold-600" />
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="text-gold-300 w-5 h-5" />
                      <h4 className="font-serif text-lg text-gold-100 font-bold">
                        Your Takeaway Dining Basket Selection ({basketCalculated.itemsCount} Items)
                      </h4>
                    </div>
                    <p className="text-xs text-charcoal-300 font-sans mt-2 leading-relaxed">
                      You've selected a royal range of pure-veg masterpieces. Click below to initiate direct dialer call-to-order takeaway at Naraingarh, or clear the selections to review further.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
                    <div className="text-left md:text-right pr-6 sm:border-r border-gold-300/10 flex flex-col justify-center">
                      <span className="text-[10px] text-gold-400 font-sans tracking-widest uppercase">Est. Total Amount</span>
                      <span className="font-serif text-2xl font-black text-gold-300">₹{basketCalculated.totalPrice}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 flex-1 sm:flex-initial items-center">
                      <button
                        onClick={clearBasket}
                        className="px-3.5 py-3 border border-red-500/20 text-red-400 hover:bg-red-950/25 text-xs font-sans uppercase tracking-widest rounded-xl transition-all cursor-pointer"
                      >
                        Clear
                      </button>
                      <button
                        onClick={onOrderOnlineTrigger}
                        className="px-4 py-3 bg-[#E23744] hover:bg-[#cb2b37] text-white text-xs font-sans font-bold uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-red-500/15"
                      >
                        <ShoppingBag size={12} />
                        Order Online
                      </button>
                      <a
                        href={`tel:9350426533`}
                        className="uppercase font-sans tracking-widest font-semibold text-xs px-5 py-3 bg-gold-400 hover:bg-gold-500 text-charcoal-950 rounded-xl transition-all flex items-center justify-center gap-1.5"
                      >
                        Call to Order
                      </a>
                    </div>
                  </div>
                </div>

                {/* Expanded list summary */}
                <div className="border-t border-gold-300/10 pt-4 mt-6">
                  <span className="text-[8px] uppercase tracking-widest text-gold-400 block mb-2 font-sans font-black">
                    Selected Items Review:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {basketCalculated.itemsList.map(({ item, qty }) => (
                      <span
                        key={item.id}
                        className="px-2.5 py-1 rounded-lg bg-charcoal-900 border border-gold-300/10 text-[10px] font-sans text-gold-200 flex items-center gap-1.5 font-medium"
                      >
                        {item.name} <span className="text-gold-400">×{qty}</span> (₹{item.price * qty})
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
