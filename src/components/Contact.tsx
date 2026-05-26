/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle, Navigation, ExternalLink, Sparkles, MessageSquare, Bot, HelpCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [currentPrompt, setCurrentPrompt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAskAI = async (e?: FormEvent, customQuestion?: string) => {
    if (e) e.preventDefault();
    const q = customQuestion || aiQuestion;
    if (!q.trim() || isLoading) return;

    setIsLoading(true);
    setErrorMsg(null);
    setCurrentPrompt(q);
    setAiResponse(null);

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      });

      if (!response.ok) {
        throw new Error('Our AI concierge is warming up. Please ensure your backend is active.');
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setAiResponse(data.answer);
      if (!customQuestion) {
        setAiQuestion('');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Communication error. Please retry in a moment.');
    } finally {
      setIsLoading(false);
    }
  };

  const presetQuestions = [
    { text: 'Paneer Signatures', query: 'What special signature Paneer gravies and tandoor items do you offer?' },
    { text: 'Pure Veg Assurance', query: 'What guarantee is there that your preparations are 100% separate pure vegetarian?' },
    { text: 'Timings & Parking', query: 'What are the exact operation hours and is parking space available for family cars?' },
    { text: 'Events & Catering', query: 'Can I host private events or order bulky outside catering services?' },
  ];

  return (
    <section id="contact" className="py-24 bg-charcoal-950 text-gold-100 relative overflow-hidden">
      {/* Visual top border styling */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title sections */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs tracking-[0.4em] text-gold-400 font-sans uppercase font-semibold">
            SECURE DIRECT CORRESPONDENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-gold-200 tracking-wide mt-2 font-medium">
            Contact & Location Details
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-charcoal-350 font-sans tracking-wide leading-relaxed">
            Visit us in Near Chungi Lautan, Naraingarh to enjoy elite pure vegetarian dining, or dispatch an enquiry for bulky outside catering solutions.
          </p>
        </div>

        {/* Triple grid card blocks for metadata info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1: Main Address */}
          <div className="luxury-glass p-6 text-center rounded-2xl border border-gold-300/10 space-y-4 hover:border-gold-300/20 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-gold-950/50 border border-gold-400/20 flex justify-center items-center text-gold-300 mx-auto">
                <MapPin size={18} />
              </div>
              <h3 className="font-serif text-lg text-gold-200 font-semibold tracking-wide">Main Restaurant Venue</h3>
              <p className="text-xs text-gold-50/80 leading-relaxed font-sans max-w-xs mx-auto">
                Near, Chungi, Lautan,<br />
                Naraingarh, Haryana 134203,<br />
                India
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=The+Saranga+Near+Chungi+Lautan+Naraingarh+Haryana+134203"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] tracking-widest text-gold-400 font-sans uppercase font-black hover:text-gold-200 transition-colors flex items-center justify-center gap-1 mt-4"
            >
              <Navigation size={11} />
              Open Live Route Directions
            </a>
          </div>

          {/* Card 2: Contact Numbers */}
          <div className="luxury-glass p-6 text-center rounded-2xl border border-gold-300/10 space-y-4 hover:border-gold-300/20 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-gold-950/50 border border-gold-400/20 flex justify-center items-center text-gold-300 mx-auto">
                <Phone size={18} />
              </div>
              <h3 className="font-serif text-lg text-gold-200 font-semibold tracking-wide">Takeaway & Reservations</h3>
              <p className="text-xs text-gold-50/80 leading-relaxed font-sans">
                Speak directly with our reservation desk of Naraingarh for food tables or takeout:
              </p>
              <div className="flex flex-col space-y-1.5 font-sans font-semibold text-gold-300">
                <a href="tel:9350426533" className="hover:text-gold-100 transition-colors">
                  +91 93504 26533 (Dine-In Desk)
                </a>
                <a href="tel:9113006519" className="hover:text-gold-100 transition-colors">
                  +91 91130 06519 (Catering Head)
                </a>
              </div>
            </div>
            <a
              href="tel:9350426533"
              className="text-[10px] tracking-widest text-gold-400 font-sans uppercase font-black hover:text-gold-200 transition-colors flex items-center justify-center gap-1 mt-4"
            >
              <Phone size={11} />
              Dial Main Desk Now
            </a>
          </div>

          {/* Card 3: Hours of Operations */}
          <div className="luxury-glass p-6 text-center rounded-2xl border border-gold-300/10 space-y-4 hover:border-gold-300/20 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-gold-950/50 border border-gold-400/20 flex justify-center items-center text-gold-300 mx-auto">
                <Clock size={18} />
              </div>
              <h3 className="font-serif text-lg text-gold-200 font-semibold tracking-wide">Hours of Operations</h3>
              <p className="text-xs text-gold-50/80 leading-relaxed font-sans">
                Open daily to host guests, serving lunch, high tea, evening family dinners, and takeouts:
              </p>
              <div className="text-xs font-sans text-gold-200 font-bold space-y-1">
                <p>Monday - Sunday (7 Days Open)</p>
                <p className="text-gold-400 text-sm">11:30 AM – 10:30 PM</p>
              </div>
            </div>
            <span className="text-[10px] tracking-widest text-green-400 font-sans uppercase font-black flex items-center justify-center gap-1.5 mt-4">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Kitchen Operating Period
            </span>
          </div>

        </div>

        {/* Instagram Profile Connect Bar */}
        <div className="mt-8 mb-16 p-5 rounded-2xl bg-gradient-to-r from-purple-950/20 via-pink-950/25 to-gold-950/20 border border-gold-300/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-full bg-pink-950/40 border border-pink-500/20 flex items-center justify-center text-pink-400 shrink-0">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
            <div>
              <span className="text-[9px] tracking-widest text-pink-400 font-sans uppercase font-extrabold block">Live Celebrations Feed</span>
              <h4 className="font-serif text-sm sm:text-base text-gold-150 font-semibold mt-0.5">Join Our Official Instagram Community</h4>
              <p className="text-[11px] text-charcoal-350 font-sans mt-1 leading-relaxed">Explore our daily updates, behind-the-scenes tandoor preparation videos, and warm guest feedback.</p>
            </div>
          </div>
          <a
            href="https://www.instagram.com/thesaranga.official/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-pink-500 text-charcoal-950 text-[10px] font-sans font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:scale-[1.01] hover:brightness-105 cursor-pointer shadow-md shadow-pink-500/10"
          >
            Visit @thesaranga.official
          </a>
        </div>

        {/* Widescreen Double Column layout: Map & Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mt-12">
          
          {/* Map display column with customized black & gold styles */}
          <div className="flex flex-col justify-between h-full space-y-6">
            <div className="luxury-glass border border-gold-300/10 rounded-2xl p-6 relative flex-1 flex flex-col justify-between overflow-hidden group shadow-lg min-h-[350px]">
              {/* Golden line coordinates */}
              <div className="absolute top-2 right-2 text-[8px] font-mono font-black text-gold-400/80 uppercase">
                LAT: 30.4764° N | LON: 77.1265° E
              </div>

              <div>
                <span className="text-[9px] tracking-widest text-gold-400 font-sans uppercase font-bold block mb-1">Interactive Route Map</span>
                <h4 className="font-serif text-xl text-gold-200 font-medium pb-4 border-b border-gold-300/10">Find Chungi Lautan Venue</h4>
                
                {/* Visual Map rendering diagram */}
                <div className="relative rounded-xl border border-gold-400/10 bg-radial-luxury h-48 my-4 flex justify-center items-center overflow-hidden">
                  
                  {/* Decorative abstract grids simulating map borders and streets */}
                  <div className="absolute inset-0 opacity-15 flex flex-col justify-between p-4 pointer-events-none">
                    <div className="h-0.5 w-full bg-gold-400" />
                    <div className="h-0.5 w-full bg-gold-400" />
                    <div className="h-0.5 w-full bg-gold-400" />
                    <div className="h-0.5 w-full bg-gold-400" />
                  </div>
                  <div className="absolute inset-0 opacity-15 flex justify-between p-4 pointer-events-none">
                    <div className="w-0.5 h-full bg-gold-400" />
                    <div className="w-0.5 h-full bg-gold-400" />
                    <div className="w-0.5 h-full bg-gold-400" />
                    <div className="w-0.5 h-full bg-gold-400" />
                  </div>

                  {/* Visual Roads */}
                  <div className="absolute left-1/4 top-0 bottom-0 w-8 bg-charcoal-900 border-l border-r border-gold-500/20 rotate-12 flex justify-center items-center">
                    <span className="text-[6px] tracking-widest text-gold-400 uppercase font-black font-sans select-none">TO LAUTAN ROAD</span>
                  </div>
                  <div className="absolute top-1/3 left-0 right-0 h-8 bg-charcoal-900 border-t border-b border-gold-500/20 -rotate-6 flex justify-center items-center">
                    <span className="text-[6px] tracking-widest text-gold-400 uppercase font-black font-sans select-none">NARAINGARH HIGHWAY</span>
                  </div>

                  {/* Marker Circle */}
                  <div className="relative z-10 p-3 bg-charcoal-950 border-2 border-gold-400 rounded-2xl flex flex-col items-center text-center shadow-2xl animate-bounce">
                    <MapPin size={18} className="text-gold-400" />
                    <span className="text-[8px] font-bold text-gold-200 mt-1 uppercase tracking-widest select-none">SARANGA</span>
                  </div>

                  {/* Nearby Landmark */}
                  <div className="absolute right-6 bottom-4 p-1.5 bg-charcoal-900/90 border border-gold-300/10 rounded-lg text-[8px] tracking-widest text-charcoal-350 font-sans uppercase font-black">
                    Near Chungi, Lautan
                  </div>
                </div>

                <p className="text-xs text-charcoal-300 font-sans leading-relaxed mt-2">
                  Situated conveniently at Chungi Lautan near the central Naraingarh corridor. Ample private modern vehicle parking spaces are fully available for all family groups.
                </p>

                {/* Virtual Shop Experience */}
                <div className="mt-4 p-3.5 rounded-xl bg-gold-950/20 border border-gold-500/10 space-y-2 text-left">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
                    <span className="text-[9px] font-sans font-bold tracking-widest text-gold-300 uppercase">Interactive Panorama</span>
                  </div>
                  <p className="text-[10px] text-charcoal-300 leading-relaxed font-sans">
                    Want to preview our pristine fine-dining layouts? Walk inside the central hall via our live Google Photosphere virtual system.
                  </p>
                  <a
                    href="https://www.google.com/local/place/fid/0x390fa70006301e7f:0x59382993d9a47bb0/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3D8vq6vwxa6LOjwG1wXJKUnA%26cb_client%3Dlu.gallery.gps%26w%3D160%26h%3D106%26yaw%3D258.94928%26pitch%3D0%26thumbfov%3D100&ik=CAISFjh2cTZ2d3hhNkxPandHMXdYSktVbkE%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[9px] font-sans font-black uppercase tracking-widest text-gold-400 hover:text-gold-200 transition-colors"
                  >
                    🚀 Enter Shop 360° Interaction
                  </a>
                </div>
              </div>

              <div className="border-t border-gold-300/5 pt-4 flex flex-col sm:flex-row gap-3 justify-between items-center bg-charcoal-900/10 -mx-6 -mb-6 p-6">
                <span className="text-[9px] text-charcoal-400 font-sans">Haryana National Route Corridor</span>
                <div className="flex gap-2 w-full sm:w-auto">
                  <a
                    href="https://www.google.com/local/place/fid/0x390fa70006301e7f:0x59382993d9a47bb0/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3D8vq6vwxa6LOjwG1wXJKUnA%26cb_client%3Dlu.gallery.gps%26w%3D160%26h%3D106%26yaw%3D258.94928%26pitch%3D0%26thumbfov%3D100&ik=CAISFjh2cTZ2d3hhNkxPandHMXdYSktVbkE%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none px-4 py-2 rounded-xl border border-gold-400/20 hover:bg-gold-500/10 text-gold-300 text-[10px] font-sans font-bold uppercase tracking-widest flex items-center justify-center gap-1 transition-all cursor-pointer"
                  >
                    Shop 360° Tour
                  </a>
                  <a
                    href="https://maps.google.com/?q=The+Saranga+Near+Chungi+Lautan+Naraingarh+Haryana+134203"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-gold-400 hover:bg-gold-500 text-charcoal-950 text-[10px] font-sans font-bold uppercase tracking-widest flex items-center justify-center gap-1 transition-all cursor-pointer"
                  >
                    <Navigation size={11} />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* AI Advisor column */}
          <div className="flex flex-col justify-between h-full space-y-6">
            <div className="luxury-glass border border-gold-300/10 rounded-2xl p-6 sm:p-8 flex-1 flex flex-col justify-between shadow-lg min-h-[460px]">
              
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="border-b border-gold-300/10 pb-4 mb-6 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] tracking-widest text-gold-400 font-sans uppercase font-bold block mb-1">Interactive Advisor</span>
                      <h4 className="font-serif text-xl text-gold-200 flex items-center gap-2">
                        <Bot size={18} className="text-gold-400" />
                        AI Dining Assistant
                      </h4>
                    </div>
                    <span className="text-[9px] bg-gold-950/40 border border-gold-500/15 text-gold-300 px-2.5 py-1 rounded-full font-sans tracking-widest uppercase font-semibold flex items-center gap-1">
                      <Sparkles size={8} className="text-gold-400 animate-pulse" />
                      Live Feed
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    {isLoading ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-center py-16 space-y-4 my-auto flex flex-col items-center justify-center"
                      >
                        <div className="relative w-12 h-12">
                          <div className="absolute inset-0 rounded-full border-2 border-gold-400/20" />
                          <div className="absolute inset-0 rounded-full border-2 border-t-gold-400 border-r-gold-400/80 animate-spin" />
                        </div>
                        <p className="text-xs text-gold-300 font-serif italic tracking-wide">
                          Consulting The Saranga registers...
                        </p>
                        <p className="text-[10px] text-charcoal-400 max-w-[240px] leading-relaxed">
                          Checking recipe booklets, dietary guidelines, and venue schedules.
                        </p>
                      </motion.div>
                    ) : errorMsg ? (
                      <motion.div
                        key="error"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-4 bg-red-950/20 border border-red-500/20 rounded-xl space-y-3"
                      >
                        <h5 className="text-xs font-bold text-red-400 font-sans tracking-wider uppercase">Connection Delayed</h5>
                        <p className="text-[11px] text-red-300/80 leading-relaxed font-sans">{errorMsg}</p>
                        <button
                          onClick={() => handleAskAI(undefined, currentPrompt || '')}
                          className="px-4 py-1.5 bg-gold-400 text-charcoal-950 font-sans font-bold text-[9px] tracking-widest uppercase rounded-lg hover:bg-gold-500 transition-all cursor-pointer"
                        >
                          Retry Question
                        </button>
                      </motion.div>
                    ) : aiResponse ? (
                      <motion.div
                        key="results"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 text-left"
                      >
                        <div className="bg-charcoal-900 border border-gold-300/5 rounded-xl p-3">
                          <p className="text-[9px] text-gold-400 font-sans uppercase tracking-widest font-extrabold flex items-center gap-1 mb-1">
                            <MessageSquare size={9} />
                            Your Guest Query:
                          </p>
                          <p className="text-xs text-gold-100 font-medium italic">"{currentPrompt}"</p>
                        </div>

                        <div className="p-4 bg-gold-950/10 border border-gold-400/10 rounded-xl max-h-60 overflow-y-auto whitespace-pre-wrap text-xs text-gold-100/90 font-sans leading-relaxed tracking-wide shadow-inner">
                          {aiResponse}
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2 border-t border-gold-300/10 justify-between items-center">
                          <button
                            onClick={() => {
                              setAiResponse(null);
                              setCurrentPrompt(null);
                            }}
                            className="text-[9px] text-gold-400 hover:text-gold-200 transition-colors uppercase font-bold tracking-widest flex items-center gap-1 font-sans cursor-pointer"
                          >
                            Ask Another Question <ArrowRight size={10} />
                          </button>
                          
                          <a
                            href="https://wa.me/919350426533"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[9px] bg-[#25D366] hover:bg-[#20ba5a] text-white px-3 py-1.5 rounded-lg flex items-center gap-1 uppercase font-bold tracking-widest transition-all shadow-md shadow-green-500/10"
                          >
                            Reserve on WhatsApp
                          </a>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="intro"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-4 text-left"
                      >
                        <p className="text-xs text-charcoal-300 leading-relaxed font-sans">
                          Welcome, honored guest. Our deep language assistant is fully trained on our recipe registers, venue timings, and dietary formulas. Select an inquiry pill below or type a customized question.
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                          {presetQuestions.map((item, index) => (
                            <button
                              key={index}
                              onClick={() => handleAskAI(undefined, item.query)}
                              className="text-left p-3.5 bg-charcoal-900 border border-gold-300/5 hover:border-gold-400/20 rounded-xl hover:bg-gold-950/20 transition-all text-xs group flex flex-col justify-between items-start gap-1 cursor-pointer"
                            >
                              <span className="text-[9px] text-gold-400 font-sans uppercase tracking-widest font-black leading-none flex items-center gap-1">
                                <HelpCircle size={8} /> {item.text}
                              </span>
                              <span className="text-[11px] text-charcoal-300 group-hover:text-gold-200 transition-colors line-clamp-1">{item.query}</span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Question Input form */}
                <form onSubmit={handleAskAI} className="pt-6 border-t border-gold-300/10 space-y-3 mt-6">
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={aiQuestion}
                      onChange={(e) => setAiQuestion(e.target.value)}
                      disabled={isLoading}
                      placeholder={isLoading ? "Wandering deep kitchen layers..." : "Type custom dietary, booking or menu question..."}
                      className="w-full bg-charcoal-900 border border-gold-300/10 focus:border-gold-450 focus:outline-none rounded-xl pl-4 pr-12 py-3.5 text-xs text-gold-100 font-sans focus:ring-1 focus:ring-gold-400/30"
                    />
                    <button
                      type="submit"
                      disabled={isLoading || !aiQuestion.trim()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gold-400 text-charcoal-950 rounded-lg hover:bg-gold-500 disabled:bg-charcoal-800 disabled:text-charcoal-450 transition-all cursor-pointer"
                    >
                      <Send size={12} />
                    </button>
                  </div>
                  <div className="flex justify-between items-center text-[8px] font-mono tracking-widest text-charcoal-400 uppercase select-none px-1">
                    <span>Direct Server Stream</span>
                    <span>Gemini 3.5 Assistant Node</span>
                  </div>
                </form>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
