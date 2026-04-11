import React, { useState } from 'react';
import { assets, cityList } from '../assets/assets';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const [pickupLocation, setPickupLocation] = useState('');
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section className='relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-background'>
            {/* Ambient Background */}
            <div className='absolute inset-0 bg-linear-to-b from-primary/5 via-transparent to-transparent pointer-events-none' />
            <div className='absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full' />

            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className='relative z-10 w-full max-w-7xl px-6 md:px-16 flex flex-col items-center text-center'
            >
                {/* Simplified Badge */}
                <motion.div variants={itemVariants} className='mb-6'>
                    <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5'>
                        <span className='text-[8px] font-black uppercase tracking-[0.3em] text-white/40'>
                            Premium Car Rental Experience
                        </span>
                    </div>
                </motion.div>

                {/* Normalized Headline - Fixed Overlap */}
                <motion.h1 
                    variants={itemVariants} 
                    className='text-4xl sm:text-5xl md:text-7xl font-black font-heading mb-6 tracking-tight uppercase leading-[1.1]'
                >
                    Redefine Your <br />
                    <span className='gradient-text italic'>Journey</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p 
                    variants={itemVariants} 
                    className='text-sm md:text-base text-white/40 mb-12 max-w-lg font-medium leading-relaxed'
                >
                    Experience the pinnacle of luxury and performance. Discover our curated fleet of world-class automobiles.
                </motion.p>

                {/* Refined Search Widget */}
                <motion.form 
                    variants={itemVariants}
                    onSubmit={(e) => { e.preventDefault(); navigate('/cars'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className='w-full max-w-4xl glass p-1.5 md:p-2 rounded-2xl shadow-2xl border-white/5 flex flex-col lg:flex-row items-center gap-2'
                >
                    <div className='flex-1 grid grid-cols-1 md:grid-cols-3 gap-2 w-full'>
                        <div className='h-16 rounded-xl flex flex-col justify-center px-6 bg-white/[0.03] hover:bg-white/[0.05] transition-all'>
                            <label className='text-[8px] font-black uppercase tracking-widest text-primary mb-1'>Location</label>
                            <select 
                                required 
                                value={pickupLocation} 
                                onChange={(e) => setPickupLocation(e.target.value)} 
                                className="w-full bg-transparent font-bold text-xs outline-none appearance-none text-white cursor-pointer"
                            >
                                <option value="" className='bg-zinc-950'>Select Port</option>
                                {cityList.map((city) => (
                                    <option key={city} value={city} className='bg-zinc-950'>{city}</option>
                                ))}
                            </select>
                        </div>

                        <div className='h-16 rounded-xl flex flex-col justify-center px-6 bg-white/[0.03] hover:bg-white/[0.05] transition-all'>
                            <label className='text-[8px] font-black uppercase tracking-widest text-primary mb-1'>From Date</label>
                            <input type='date' className='w-full bg-transparent font-bold text-xs outline-none text-white inverted-date-picker' required />
                        </div>

                        <div className='h-16 rounded-xl flex flex-col justify-center px-6 bg-white/[0.03] hover:bg-white/[0.05] transition-all'>
                            <label className='text-[8px] font-black uppercase tracking-widest text-primary mb-1'>Return Date</label>
                            <input type='date' className='w-full bg-transparent font-bold text-xs outline-none text-white inverted-date-picker' required />
                        </div>
                    </div>

                    <button type="submit" className='btn-primary h-16 w-full lg:w-auto px-8 rounded-xl flex items-center justify-center gap-3'>
                        <img src={assets.search_icon} alt="Search" className='w-4 h-4 brightness-200' />
                        <span className='whitespace-nowrap'>Find My Ride</span>
                    </button>
                </motion.form>

                {/* Balanced Car Image */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="relative w-full max-w-4xl mt-16"
                >
                    <img 
                        src={assets.main_car} 
                        alt="Main Car" 
                        className='w-full object-contain filter drop-shadow-[0_40px_60px_rgba(99,102,241,0.2)] scale-110' 
                    />
                    <div className='absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-primary/10 blur-[40px] rounded-[100%] -z-0'></div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
