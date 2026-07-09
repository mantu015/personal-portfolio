'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Send, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';
import Magnetic from '../Magnetic';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);

    // Simulate server side transmission
    await new Promise((resolve) => setTimeout(resolve, 1800));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Fire premium confetti explosion
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#00d2ff', '#9d4edd', '#ffffff'],
    });
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full py-24 px-6 md:px-16 lg:px-24 flex flex-col justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background glow meshes */}
      <div className="absolute right-[10%] top-[20%] w-[350px] h-[350px] rounded-full filter blur-[150px] bg-accent-blue/5 pointer-events-none -z-10"></div>
      <div className="absolute left-[10%] bottom-[10%] w-[350px] h-[350px] rounded-full filter blur-[150px] bg-accent-purple/5 pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16 text-left">
          <span className="font-mono text-xs text-accent-blue uppercase tracking-[0.3em] font-bold mb-3">
            07 / Contact
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            Get In Touch
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-accent-blue to-accent-purple mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left info column (Span 5) */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-between p-8 rounded-2xl glassmorphism">
            <div className="text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 uppercase">
                Let&apos;s build something exceptional.
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed font-normal mb-8">
                I am looking for full-time software development roles and project collaborations. 
                Whether you have a question or just want to say hi, my inbox is open!
              </p>

              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/5 text-accent-blue">
                    <Mail size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Email</span>
                    <a href="mailto:mangalkiranp@gmail.com" className="text-sm text-white hover:text-accent-blue transition-colors font-medium">
                      mangalkiranp@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/5 text-accent-purple">
                    <Phone size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Phone</span>
                    <a href="tel:+918144813742" className="text-sm text-white hover:text-accent-purple transition-colors font-medium">
                      +91 8144813742
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/5 text-accent-blue">
                    <MapPin size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Location</span>
                    <span className="text-sm text-zinc-300 font-medium">
                      Bhubaneswar, Odisha, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 text-zinc-600 font-mono text-[10px] uppercase tracking-widest text-left">
              © {new Date().getFullYear()} MANGALAKIRAN PRUSTY
            </div>
          </div>

          {/* Right form column (Span 7) */}
          <div className="col-span-1 lg:col-span-7 p-8 rounded-2xl glassmorphism flex flex-col justify-center relative min-h-[450px]">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6 w-full text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-accent-blue transition-colors focus:ring-1 focus:ring-accent-blue/30"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-accent-blue transition-colors focus:ring-1 focus:ring-accent-blue/30"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="subject" className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formState.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-accent-blue transition-colors focus:ring-1 focus:ring-accent-blue/30"
                      placeholder="Opportunity / Collaboration"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-accent-blue transition-colors focus:ring-1 focus:ring-accent-blue/30 resize-none"
                      placeholder="Hi Kiran, let's discuss..."
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="mt-4 flex justify-end">
                    <Magnetic>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm tracking-wide shadow-lg shadow-white/5 hover:bg-zinc-200 transition-colors disabled:opacity-50 cursor-pointer clickable"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="h-4 w-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send size={14} />
                          </>
                        )}
                      </button>
                    </Magnetic>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="flex flex-col items-center justify-center text-center p-6"
                >
                  <div className="h-16 w-16 rounded-full bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center text-accent-blue mb-6">
                    <CheckCircle size={36} />
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-wide mb-3">
                    Message Dispatched!
                  </h3>
                  <p className="text-zinc-400 text-sm max-w-sm leading-relaxed mb-8">
                    Thanks for reaching out, {formState.name}! Your transmission was successfully processed. 
                    I will reply to you shortly.
                  </p>

                  <Magnetic>
                    <button
                      onClick={() => {
                        setIsSuccess(false);
                        setFormState({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="px-6 py-3 rounded-full border border-white/10 glassmorphism text-xs font-semibold text-white uppercase tracking-wider hover:border-white/20 transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </Magnetic>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
