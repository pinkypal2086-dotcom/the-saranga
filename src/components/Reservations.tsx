/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent, MouseEvent } from 'react';
import { CalendarDays, Users, Gift, ScrollText, CheckCircle2, Ticket, Sparkles, Trash2, Calendar, Clock, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reservation } from '../types';

export default function Reservations() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState('Family Dinner');
  const [specialRequests, setSpecialRequests] = useState('');
  
  const [activeTab, setActiveTab] = useState<'book' | 'history'>('book');
  const [myReservations, setMyReservations] = useState<Reservation[]>([]);
  const [lastSubmittedId, setLastSubmittedId] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const cached = localStorage.getItem('the_saranga_bookings');
    if (cached) {
      try {
        setMyReservations(JSON.parse(cached));
      } catch (e) {
        console.error('Failed reading reservation cache', e);
      }
    }
  }, []);

  // Save changes to localStorage helper
  const saveBookings = (list: Reservation[]) => {
    setMyReservations(list);
    localStorage.setItem('the_saranga_bookings', JSON.stringify(list));
  };

  const getWhatsAppUrl = (booking: {
    name: string;
    phone: string;
    date: string;
    time: string;
    guests: number;
    occasion: string;
    specialRequests?: string;
  }) => {
    const text = `Hello The Saranga! 🌟 I would like to reserve a table:
- *Name*: ${booking.name}
- *Phone*: ${booking.phone}
- *Date*: ${booking.date}
- *Time*: ${booking.time}
- *Guests*: ${booking.guests} Guests
- *Occasion*: ${booking.occasion}
${booking.specialRequests ? `- *Special Requests*: ${booking.specialRequests}` : ""}`.trim();

    return `https://wa.me/919350426533?text=${encodeURIComponent(text)}`;
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date || !time) {
      return;
    }

    const uniqueId = `SRG-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: Reservation = {
      id: uniqueId,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      occasion,
      specialRequests: specialRequests.trim() || undefined,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    const updated = [newBooking, ...myReservations];
    saveBookings(updated);
    setLastSubmittedId(uniqueId);

    // Construct and trigger direct WhatsApp link in a new container tab
    const url = getWhatsAppUrl(newBooking);
    window.open(url, '_blank', 'noopener,noreferrer');

    // Reset form fields
    setName('');
    setPhone('');
    setSpecialRequests('');
  };

  const cancelReservation = (id: string) => {
    const updated = myReservations.map((item) =>
      item.id === id ? { ...item, status: 'cancelled' as const } : item
    );
    saveBookings(updated);
    if (lastSubmittedId === id) {
      setLastSubmittedId(null);
    }
  };

  const deleteFromHistory = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    const updated = myReservations.filter((item) => item.id !== id);
    saveBookings(updated);
    if (lastSubmittedId === id) {
      setLastSubmittedId(null);
    }
  };

  // Find booking details of final confirmation ticket card
  const lastBookingDetails = myReservations.find((b) => b.id === lastSubmittedId);

  // Standard elegant timeslots
  const timeSlots = [
    { value: '12:00 PM', label: '12:00 PM (Lunch Opening)' },
    { value: '01:00 PM', label: '01:00 PM (Lunch Standard)' },
    { value: '02:00 PM', label: '02:00 PM (Midday)' },
    { value: '03:00 PM', label: '03:00 PM (Late Lunch)' },
    { value: '06:00 PM', label: '06:00 PM (Dinner Opening)' },
    { value: '07:30 PM', label: '07:30 PM (Dinner Prime)' },
    { value: '08:30 PM', label: '08:30 PM (Dinner Prime)' },
    { value: '09:30 PM', label: '09:30 PM (Late Dining)' },
    { value: '10:00 PM', label: '10:00 PM (Final Reservation)' },
  ];

  const occasionsList = [
    'Family Gathering',
    'Birthday Celebration',
    'Wedding Anniversary',
    'Business Lunch',
    'Romantic Date Dinner',
    'Casual Dine-Out'
  ];

  return (
    <section id="reservations" className="py-24 bg-charcoal-950 text-gold-100 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-[10%] left-[-100px] w-96 h-96 rounded-full bg-gold-400/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-100px] w-96 h-96 rounded-full bg-gold-400/5 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title elements */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs tracking-[0.4em] text-gold-400 font-sans uppercase font-semibold">
            LUXURY BOOKING BOARD
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-gold-200 tracking-wide mt-2 font-medium">
            Reserve Your Haven
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-charcoal-300 font-sans tracking-wide leading-relaxed">
            Ensure your table at Chungi, Naraingarh is meticulously set up for dry-fruit tandooris and velvety paneer. We offer free priority bookings for celebratory gatherings.
          </p>

          {/* Sorter tabs */}
          <div className="flex border-b border-gold-300/10 justify-center gap-6 mt-10">
            <button
              onClick={() => {
                setActiveTab('book');
                setLastSubmittedId(null);
              }}
              className={`pb-3 font-sans text-xs uppercase tracking-widest transition-all cursor-pointer relative ${
                activeTab === 'book' ? 'text-gold-300 font-bold' : 'text-charcoal-400 hover:text-gold-200'
              }`}
            >
              Configure Dining Bookings
              {activeTab === 'book' && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-400" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`pb-3 font-sans text-xs uppercase tracking-widest transition-all cursor-pointer relative ${
                activeTab === 'history' ? 'text-gold-300 font-bold' : 'text-charcoal-400 hover:text-gold-200'
              }`}
            >
              My Reserved Board Passes ({myReservations.length})
              {activeTab === 'history' && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-400" />
              )}
            </button>
          </div>
        </div>

        {/* Dynamic Display boards */}
        <div className="grid grid-cols-1">

          {/* TAB 1: Booking Form Board */}
          {activeTab === 'book' && (
            <div className="max-w-3xl mx-auto w-full">
              
              <AnimatePresence mode="wait">
                
                {/* Visual Ticket Receipt on Success */}
                {lastBookingDetails ? (
                  <motion.div
                    key="receipt"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="luxury-glass border border-gold-400/30 p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-2xl space-y-6"
                  >
                    {/* Glowing gold backlighting */}
                    <div className="absolute -top-12 -left-12 w-28 h-28 bg-gold-400/20 blur-xl rounded-full" />
                    
                    {/* Golden jagged ticket notches */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 w-6 h-6 rounded-full bg-charcoal-950 border border-gold-400/20 z-10" />
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 w-6 h-6 rounded-full bg-charcoal-950 border border-gold-400/20 z-10" />

                    <div className="text-center pb-4 border-b border-dashed border-gold-300/15">
                      <CheckCircle2 size={44} className="text-gold-400 mx-auto mb-3" />
                      <span className="text-[10px] tracking-[0.3em] font-sans font-medium text-gold-400 uppercase">
                        CONFIRMED RESERVATION RECIEVED
                      </span>
                      <h3 className="font-serif text-2xl text-gold-200 mt-1 uppercase font-bold tracking-wider">
                        Welcome to the Saranga Guestlist
                      </h3>
                    </div>

                    {/* Main Receipt grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 text-xs font-sans text-gold-50/90 leading-relaxed">
                      
                      <div className="space-y-4">
                        <div>
                          <span className="text-[9px] tracking-widest text-charcoal-400 uppercase block font-medium">Guest Salon Host Name:</span>
                          <span className="text-sm text-gold-200 font-serif font-black">{lastBookingDetails.name}</span>
                        </div>
                        <div>
                          <span className="text-[9px] tracking-widest text-charcoal-400 uppercase block font-medium">Verified Phone Contact:</span>
                          <span className="text-sm text-gold-200">{lastBookingDetails.phone}</span>
                        </div>
                        <div>
                          <span className="text-[9px] tracking-widest text-charcoal-400 uppercase block font-medium">Arranged Occasion:</span>
                          <span className="text-xs px-2 py-0.5 rounded bg-gold-950/40 border border-gold-500/10 text-gold-300 w-fit block mt-1 font-semibold">{lastBookingDetails.occasion}</span>
                        </div>
                      </div>

                      <div className="space-y-4 sm:border-l sm:border-gold-300/10 sm:pl-6">
                        <div>
                          <span className="text-[9px] tracking-widest text-charcoal-400 uppercase block font-medium">Assigned Table Pass ID:</span>
                          <span className="text-sm font-mono text-gold-300 font-bold flex items-center gap-1">
                            <Ticket size={13} />
                            {lastBookingDetails.id}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-[9px] tracking-widest text-charcoal-400 uppercase block font-medium">Date:</span>
                            <span className="text-xs text-gold-200 font-semibold">{lastBookingDetails.date}</span>
                          </div>
                          <div>
                            <span className="text-[9px] tracking-widest text-charcoal-400 uppercase block font-medium">Selected Slot:</span>
                            <span className="text-xs text-gold-200 font-semibold">{lastBookingDetails.time}</span>
                          </div>
                        </div>
                        <div>
                          <span className="text-[9px] tracking-widest text-charcoal-400 uppercase block font-medium">Group Party Capacity:</span>
                          <span className="text-xs text-gold-200 font-bold">{lastBookingDetails.guests} Guests (Dine-In Priority)</span>
                        </div>
                      </div>
                    </div>

                    {lastBookingDetails.specialRequests && (
                      <div className="p-4 rounded-xl bg-charcoal-900 border border-gold-300/5 text-xs text-charcoal-300">
                        <span className="text-[9px] uppercase tracking-widest text-gold-400 block font-bold mb-1">
                          Special Dietary / Room Request Remarks:
                        </span>
                        “{lastBookingDetails.specialRequests}”
                      </div>
                    )}

                    {/* QR Code Grid style */}
                    <div className="border-t border-gold-300/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-6">
                      <div className="text-left space-y-1">
                        <div className="flex items-center gap-1 text-[10px] text-green-400 font-bold uppercase tracking-widest">
                          <Sparkles size={11} />
                          Automated Confirmation Validated
                        </div>
                        <p className="text-[10px] text-charcoal-400 leading-relaxed max-w-sm">
                          Please show this golden Boarding Pass at our welcome foyer desk in Naraingarh for priority family seating. Walk-ins held until 10:30 PM.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
                        <a
                          href={getWhatsAppUrl(lastBookingDetails)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-[10px] font-sans tracking-widest font-bold uppercase rounded-xl transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 shadow-lg shadow-green-500/10"
                        >
                          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.586 1.982 14.11 1.96 11.481 1.96c-5.436 0-9.861 4.371-9.864 9.8.0 1.704.455 3.371 1.316 4.834L1.93 21.015l4.717-1.861zM17.73 15.63c-.316-.158-1.872-.924-2.162-1.03-.29-.105-.502-.158-.713.158-.21.317-.818 1.03-.99 1.223-.173.193-.346.217-.663.059-.317-.159-1.339-.494-2.55-1.577-.94-.84-1.575-1.878-1.759-2.195-.184-.317-.02-.488.138-.646.142-.142.316-.37.475-.554.159-.184.21-.316.316-.528.106-.21.053-.396-.026-.554-.079-.159-.713-1.714-.977-2.35-.258-.62-.519-.535-.713-.545-.184-.01-.397-.01-.61-.01-.212 0-.557.08-.847.397-.29.317-1.11 1.084-1.11 2.644 0 1.56 1.137 3.064 1.296 3.276.159.213 2.237 3.42 5.42 4.795.757.327 1.348.522 1.81.668.761.243 1.453.209 1.993.129.601-.09 1.872-.764 2.136-1.464.264-.7 0-1.3-.079-1.428-.08-.129-.29-.211-.607-.37z"/></svg>
                          Speak on WhatsApp
                        </a>
                        <button
                          onClick={() => setLastSubmittedId(null)}
                          className="px-4 py-2.5 bg-gold-400 hover:bg-gold-500 text-charcoal-950 text-[10px] font-sans tracking-widest font-bold uppercase rounded-xl transition-all cursor-pointer inline-flex items-center gap-1.5"
                        >
                          Book Another
                        </button>
                        <button
                          onClick={() => cancelReservation(lastBookingDetails.id)}
                          className="px-3.5 py-2.5 border border-red-500/20 hover:bg-red-950/20 text-red-400 text-[10px] font-sans tracking-widest uppercase rounded-xl transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>

                  </motion.div>
                ) : (
                  
                  /* Dynamic Interactive form */
                  <motion.form
                    key="form"
                    id="reservation-setup-form"
                    onSubmit={handleFormSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="luxury-glass p-6 sm:p-10 rounded-3xl border border-gold-300/10 space-y-8 shadow-xl"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gold-300/10 pb-4">
                      <div>
                        <h4 className="font-serif text-xl text-gold-200">Table Settings & Details</h4>
                        <p className="text-xs text-charcoal-400 font-sans">Submit your reservation details below to instantly pre-compose your WhatsApp booking.</p>
                      </div>
                      <a
                        href="https://wa.me/919350426533?text=Hello%20The%20Saranga!%20I'd%20like%20to%20reserve%20a%20table."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 text-green-400 px-3 py-1.5 rounded-full font-sans uppercase tracking-widest font-bold flex items-center gap-1.5 transition-all"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                        Quick Chat
                      </a>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name Entry */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] tracking-widest text-gold-400 uppercase font-sans font-bold flex items-center gap-1">
                          Host Guest Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Lord Chaitanya / Amit Saini"
                          className="w-full bg-charcoal-900/60 border border-gold-300/10 focus:border-gold-400 focus:outline-none rounded-xl px-4 py-3 text-xs text-gold-100 font-sans transition-all"
                        />
                      </div>

                      {/* Phone Entry */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] tracking-widest text-gold-400 uppercase font-sans font-bold flex items-center gap-1">
                          Contact Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 93504 26533"
                          className="w-full bg-charcoal-900/60 border border-gold-300/10 focus:border-gold-400 focus:outline-none rounded-xl px-4 py-3 text-xs text-gold-100 font-sans transition-all"
                        />
                      </div>

                      {/* Guests selection */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] tracking-widest text-gold-400 uppercase font-sans font-bold flex items-center gap-1">
                          Number of Guests <span className="text-red-500">*</span>
                        </label>
                        <div className="flex items-center bg-charcoal-900/60 border border-gold-300/10 rounded-xl px-4 py-2">
                          <Users className="text-gold-400 mr-3 w-4 h-4" />
                          <input
                            type="number"
                            min="1"
                            max="30"
                            required
                            value={guests}
                            onChange={(e) => setGuests(parseInt(e.target.value) || 2)}
                            className="bg-transparent text-xs text-gold-100 w-full focus:outline-none font-sans font-bold"
                          />
                          <span className="text-[10px] text-charcoal-400 font-sans uppercase tracking-widest ml-2 whitespace-nowrap">
                            Table size
                          </span>
                        </div>
                      </div>

                      {/* Occasion Option */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] tracking-widest text-gold-400 uppercase font-sans font-bold flex items-center gap-1">
                          Occasion details
                        </label>
                        <select
                          value={occasion}
                          onChange={(e) => setOccasion(e.target.value)}
                          className="w-full bg-charcoal-900 border border-gold-300/10 focus:border-gold-400 focus:outline-none rounded-xl px-4 py-3 text-xs text-gold-100 font-sans transition-all"
                        >
                          {occasionsList.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Date selection */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] tracking-widest text-gold-400 uppercase font-sans font-bold flex items-center gap-1">
                          Booking Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-charcoal-900 border border-gold-300/10 focus:border-gold-400 focus:outline-none rounded-xl px-4 py-3 text-xs text-gold-100 font-sans transition-all accent-gold-500"
                        />
                      </div>

                      {/* Time slot selection */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] tracking-widest text-gold-400 uppercase font-sans font-bold flex items-center gap-1">
                          Sittings Slots Time <span className="text-red-500">*</span>
                        </label>
                        <select
                          required
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full bg-charcoal-900 border border-gold-300/10 focus:border-gold-400 focus:outline-none rounded-xl px-4 py-3 text-xs text-gold-100 font-sans transition-all"
                        >
                          <option value="">-- Choose Sitting Slots --</option>
                          {timeSlots.map((t) => (
                            <option key={t.value} value={t.value}>
                              {t.label}
                            </option>
                          ))}
                        </select>
                      </div>

                    </div>

                    {/* Special request field */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] tracking-widest text-gold-400 uppercase font-sans font-bold">
                        Special Requests / Remarks (Optional)
                      </label>
                      <textarea
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder="e.g. Please arrange window seat, child high chair, or extra mild spices for elderly family members..."
                        className="w-full bg-charcoal-900/60 border border-gold-300/10 focus:border-gold-400 focus:outline-none rounded-xl p-4 text-xs text-gold-100 font-sans transition-all h-24 resize-none"
                      />
                    </div>

                     {/* Form actions */}
                     <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-gold-300/10">
                       <p className="text-[10px] text-charcoal-405 leading-normal max-w-sm text-center sm:text-left">
                         Submitting this form confirms your booking locally and automatically launches WhatsApp to send the booking details to the live desk.
                       </p>
                       
                       <button
                         type="submit"
                         className="px-8 py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-sans font-bold text-xs tracking-widest uppercase rounded-xl shadow-lg shadow-green-500/15 transition-all transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 w-full sm:w-auto"
                       >
                         <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.586 1.982 14.11 1.96 11.481 1.96c-5.436 0-9.861 4.371-9.864 9.8.0 1.704.455 3.371 1.316 4.834L1.93 21.015l4.717-1.861zM17.73 15.63c-.316-.158-1.872-.924-2.162-1.03-.29-.105-.502-.158-.713.158-.21.317-.818 1.03-.99 1.223-.173.193-.346.217-.663.059-.317-.159-1.339-.494-2.55-1.577-.94-.84-1.575-1.878-1.759-2.195-.184-.317-.02-.488.138-.646.142-.142.316-.37.475-.554.159-.184.21-.316.316-.528.106-.21.053-.396-.026-.554-.079-.159-.713-1.714-.977-2.35-.258-.62-.519-.535-.713-.545-.184-.01-.397-.01-.61-.01-.212 0-.557.08-.847.397-.29.317-1.11 1.084-1.11 2.644 0 1.56 1.137 3.064 1.296 3.276.159.213 2.237 3.42 5.42 4.795.757.327 1.348.522 1.81.668.761.243 1.453.209 1.993.129.601-.09 1.872-.764 2.136-1.464.264-.7 0-1.3-.079-1.428-.08-.129-.29-.211-.607-.37z"/></svg>
                         Confirm & Book on WhatsApp
                       </button>
                     </div>

                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          )}

          {/* TAB 2: Booking list history */}
          {activeTab === 'history' && (
            <div className="max-w-4xl mx-auto w-full">
              {myReservations.length === 0 ? (
                <div className="text-center py-20 border border-dashed border-gold-300/10 rounded-3xl bg-charcoal-900/10 p-8">
                  <CalendarDays size={40} className="text-gold-400/30 mx-auto mb-4" />
                  <h4 className="font-serif text-lg text-gold-300 font-medium">No Bookings Registered On Your Device</h4>
                  <p className="text-xs text-charcoal-400 font-sans mt-2 max-w-sm mx-auto">
                    Configure a complimentary table sitting reservation. Once confirmed, your live gold boarding pass records will populate here for on-demand access.
                  </p>
                  <button
                    onClick={() => setActiveTab('book')}
                    className="mt-6 px-5 py-2.5 rounded-full bg-gold-400 hover:bg-gold-500 text-charcoal-950 text-xs font-sans font-semibold tracking-widest uppercase cursor-pointer"
                  >
                    Reserver Table Sitting Now
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myReservations.map((item) => (
                    <div
                      key={item.id}
                      className={`luxury-glass border p-5 rounded-2xl relative flex flex-col justify-between transition-all duration-300 ${
                        item.status === 'cancelled'
                          ? 'border-red-500/20 opacity-60'
                          : lastSubmittedId === item.id
                          ? 'border-gold-300 bg-gold-950/20 shadow-lg shadow-gold-400/5'
                          : 'border-gold-300/10 hover:border-gold-300/30'
                      }`}
                    >
                      <div>
                        {/* Title indices */}
                        <div className="flex justify-between items-start border-b border-gold-300/10 pb-3 mb-4">
                          <div>
                            <span className="text-[8px] font-mono font-bold text-gold-400 tracking-wider">CODE: {item.id}</span>
                            <h3 className="font-serif text-base text-gold-200 mt-0.5">{item.name}</h3>
                          </div>
                          
                          {/* Siting badge markers */}
                          <div className="flex items-center gap-1.5">
                            {item.status === 'confirmed' ? (
                              <span className="text-[9px] bg-green-950/30 border border-green-500/20 text-green-400 px-2 py-0.5 rounded font-sans uppercase font-bold tracking-widest">
                                Confirmed
                              </span>
                            ) : (
                              <span className="text-[9px] bg-red-950/30 border border-red-500/20 text-red-400 px-2 py-0.5 rounded font-sans uppercase font-bold tracking-widest">
                                Cancelled
                              </span>
                            )}
                            
                            <button
                              onClick={(e) => deleteFromHistory(item.id, e)}
                              className="p-1 text-charcoal-400 hover:text-red-400 transition-colors cursor-pointer"
                              title="Delete Record"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>

                        {/* Booking card statistics */}
                        <div className="space-y-3 text-xs text-charcoal-200 font-sans">
                          <div className="flex items-center gap-2">
                            <Calendar size={13} className="text-gold-400" />
                            <span>Date: <strong className="text-gold-200">{item.date}</strong></span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={13} className="text-gold-400" />
                            <span>Sitting Time Slot: <strong className="text-gold-200">{item.time}</strong></span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users size={13} className="text-gold-400" />
                            <span>Party Capacity: <strong className="text-gold-200">{item.guests} Guests</strong> (VIP Lounge)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Gift size={13} className="text-gold-400" />
                            <span>Occasion: <strong className="text-gold-300">{item.occasion}</strong></span>
                          </div>
                        </div>
                      </div>

                      {/* Card actions */}
                      {item.status === 'confirmed' && (
                        <div className="flex justify-end gap-2 border-t border-gold-300/5 pt-4 mt-4">
                          <button
                            onClick={() => cancelReservation(item.id)}
                            className="px-3 py-1.5 text-[9px] font-sans font-medium tracking-widest uppercase text-red-400 hover:bg-red-950/20 border border-red-500/10 rounded-lg transition-all cursor-pointer"
                          >
                            Cancel Reservation
                          </button>
                          <button
                            onClick={() => {
                              setLastSubmittedId(item.id);
                              setActiveTab('book');
                            }}
                            className="px-3 py-1.5 text-[9px] font-sans font-bold tracking-widest uppercase bg-gold-400 hover:bg-gold-500 text-charcoal-950 rounded-lg transition-all cursor-pointer"
                          >
                            Show Boarding Pass
                          </button>
                        </div>
                      )}

                      {/* Deleted footer indicator details */}
                      {item.status === 'cancelled' && (
                        <p className="text-[9px] text-red-500 font-sans uppercase tracking-widest mt-4 text-right">
                          Dine-In Space Released
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Telephone Backup Desk info block */}
        <div className="mt-16 text-center">
          <p className="text-xs text-charcoal-400 font-sans tracking-wide">
            Need custom layouts, high-volume seating configurations (30+ guests), or separate corporate catering menus?
          </p>
          <div className="inline-flex flex-wrap justify-center gap-4 mt-4">
            <a
              href="tel:9350426533"
              className="flex items-center gap-2 text-xs font-sans text-gold-300 hover:text-gold-100 transition-colors uppercase tracking-wider font-semibold"
            >
              <PhoneCall size={12} className="text-gold-400" />
              <span>Desk Direct: +91 93504 26533</span>
            </a>
            <span className="hidden sm:inline text-gold-400/20">•</span>
            <a
              href="tel:9113006519"
              className="flex items-center gap-2 text-xs font-sans text-gold-300 hover:text-gold-100 transition-colors uppercase tracking-wider font-semibold"
            >
              <PhoneCall size={12} className="text-gold-400" />
              <span>Catering Direct: +91 91130 06519</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
