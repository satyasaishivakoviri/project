import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Title from '../components/Title';
import { Mail, PhoneCall, MapPin, User, MessageSquare, Send, ArrowRight } from 'lucide-react';
import { assets } from '../assets/assets';

const Contact = () => {
    const [focusedField, setFocusedField] = useState(null);

    const inputClasses = "w-full bg-[#020617]/50 hover:bg-[#020617]/80 focus:bg-[#020617] border border-white/5 hover:border-white/10 focus:border-[#6366f1]/50 rounded-2xl outline-none text-white text-sm transition-all duration-300 placeholder:text-white/20";

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    return (
        <div className='pt-32 pb-24 px-6 md:px-16 lg:px-24 xl:px-32 min-h-screen relative overflow-hidden'>
            {/* Ambient Background Glows */}
            <div className='absolute top-20 left-0 w-[500px] h-[500px] bg-[#6366f1]/10 blur-[150px] pointer-events-none rounded-full mix-blend-screen' />
            <div className='absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/5 blur-[150px] pointer-events-none rounded-full mix-blend-screen' />

            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className='text-center max-w-2xl mx-auto mb-20 relative z-10'
            >
                <Title 
                    title="Get In Touch" 
                    subTitle="Have questions? We're here to help you get behind the right wheel. Our concierge team is available 24/7 for our distinguished clients." 
                />
            </motion.div>

            <div className='grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16 max-w-[1400px] mx-auto relative z-10'>
                
                {/* Form Section */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className='lg:col-span-3 glass p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden group/form'
                >
                    {/* Subtle form background glow */}
                    <div className='absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover/form:opacity-100 transition-opacity duration-700' />

                    <form className='space-y-6 relative z-10' onSubmit={(e) => e.preventDefault()}>
                        
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            {/* Full Name */}
                            <motion.div variants={itemVariants} className='space-y-2'>
                                <label className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] ml-1 transition-colors ${focusedField === 'name' ? 'text-[#6366f1]' : 'text-white/40'}`}>
                                    <User className='w-3 h-3' /> Full Name
                                </label>
                                <div className='relative'>
                                    <input 
                                        type="text" 
                                        placeholder="John Doe" 
                                        className={`${inputClasses} h-14 px-5`} 
                                        onFocus={() => setFocusedField('name')}
                                        onBlur={() => setFocusedField(null)}
                                    />
                                </div>
                            </motion.div>

                            {/* Email Address */}
                            <motion.div variants={itemVariants} className='space-y-2'>
                                <label className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] ml-1 transition-colors ${focusedField === 'email' ? 'text-[#6366f1]' : 'text-white/40'}`}>
                                    <Mail className='w-3 h-3' /> Email Address
                                </label>
                                <input 
                                    type="email" 
                                    placeholder="john@example.com" 
                                    className={`${inputClasses} h-14 px-5`}
                                    onFocus={() => setFocusedField('email')}
                                    onBlur={() => setFocusedField(null)}
                                />
                            </motion.div>
                        </div>

                        {/* Subject */}
                        <motion.div variants={itemVariants} className='space-y-2'>
                            <label className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] ml-1 transition-colors ${focusedField === 'subject' ? 'text-[#6366f1]' : 'text-white/40'}`}>
                                <MessageSquare className='w-3 h-3' /> Subject
                            </label>
                            <input 
                                type="text" 
                                placeholder="Inquiry about premium fleet rental" 
                                className={`${inputClasses} h-14 px-5`}
                                onFocus={() => setFocusedField('subject')}
                                onBlur={() => setFocusedField(null)}
                            />
                        </motion.div>

                        {/* Message */}
                        <motion.div variants={itemVariants} className='space-y-2'>
                            <label className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] ml-1 transition-colors ${focusedField === 'message' ? 'text-[#6366f1]' : 'text-white/40'}`}>
                                <MessageSquare className='w-3 h-3' /> Your Message
                            </label>
                            <textarea 
                                rows={5} 
                                placeholder="Tell us how we can assist you..." 
                                className={`${inputClasses} py-5 px-5 resize-none`}
                                onFocus={() => setFocusedField('message')}
                                onBlur={() => setFocusedField(null)}
                            ></textarea>
                        </motion.div>

                        {/* Submit Button */}
                        <motion.button 
                            variants={itemVariants}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            type="submit" 
                            className='w-full h-16 mt-4 rounded-2xl bg-[#6366f1] hover:bg-[#4f46e5] text-white font-black uppercase tracking-[0.2em] text-[11px] flex items-center justify-center gap-3 transition-all relative overflow-hidden group shadow-[0_0_30px_-5px_rgba(99,102,241,0.4)] border border-[#c7d2fe]/20'
                        >
                            <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]'></div>
                            <span className='relative z-10'>Send Transmission</span>
                            <ArrowRight className='w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform' />
                        </motion.button>
                    </form>
                </motion.div>

                {/* Right Side: Info Cards */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className='lg:col-span-2 space-y-6 flex flex-col'
                >
                    {/* Contact Cards */}
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6'>
                        <motion.div variants={itemVariants} className='glass p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors group cursor-pointer'>
                            <div className='w-12 h-12 bg-[#6366f1]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-[#6366f1]/20'>
                                <PhoneCall className='w-5 h-5 text-[#6366f1]' />
                            </div>
                            <h4 className='text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-2 group-hover:text-white/60 transition-colors'>VIP Direct Line</h4>
                            <p className='font-bold text-xl text-white'>+91 98765 43210</p>
                        </motion.div>

                        <motion.div variants={itemVariants} className='glass p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors group cursor-pointer'>
                            <div className='w-12 h-12 bg-[#6366f1]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-[#6366f1]/20'>
                                <Mail className='w-5 h-5 text-[#6366f1]' />
                            </div>
                            <h4 className='text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-2 group-hover:text-white/60 transition-colors'>Email Concierge</h4>
                            <p className='font-bold text-lg text-white'>support@idlewheels.com</p>
                        </motion.div>
                    </div>

                    {/* Location Card */}
                    <motion.div variants={itemVariants} className='glass p-3 rounded-[2rem] border border-white/5 flex-1 min-h-[250px] relative overflow-hidden group'>
                        <div className='absolute inset-0 bg-[url("https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop")] bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-700 grayscale'></div>
                        <div className='absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/80 to-transparent'></div>
                        
                        <div className='relative w-full h-full flex flex-col items-center justify-end text-center p-8 pb-10'>
                            <div className='w-16 h-16 bg-[#6366f1]/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-[#6366f1]/30 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 shadow-[0_0_30px_-5px_rgba(99,102,241,0.5)]'>
                                <MapPin className='w-7 h-7 text-[#6366f1]' />
                            </div>
                            <h4 className='text-white font-black uppercase tracking-[0.1em] text-xl mb-1'>Visakhapatnam HQ</h4>
                            <p className='text-[11px] font-bold uppercase tracking-[0.2em] text-[#6366f1]'>Andhra Pradesh, India</p>
                        </div>
                    </motion.div>

                    {/* Social Row */}
                    <motion.div variants={itemVariants} className='flex items-center gap-4 pt-2'>
                        {[
                            { icon: assets.facebook_logo, label: 'Facebook' },
                            { icon: assets.twitter_logo, label: 'Twitter' },
                            { icon: assets.instagram_logo, label: 'Instagram' }
                        ].map((social, idx) => (
                            <motion.a 
                                whileHover={{ y: -5, scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                key={idx} 
                                href="#" 
                                title={social.label}
                                className='flex-1 h-16 glass rounded-2xl flex items-center justify-center border border-white/5 hover:border-[#6366f1]/30 hover:bg-[#6366f1]/10 transition-colors group'
                            >
                                <img src={social.icon} alt={social.label} className='w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:invert transition-all duration-300' />
                            </motion.a>
                        ))}
                    </motion.div>

                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
