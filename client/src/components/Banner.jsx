import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const Banner = () => {
  const navigate = useNavigate();

  return (
    <section className='section-spacing px-6 md:px-16 lg:px-24 xl:px-32'>
        <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className='relative glass overflow-hidden rounded-[3rem] p-10 md:p-20 flex flex-col md:flex-row items-center gap-12 bg-linear-to-br from-primary/20 via-primary/5 to-transparent border-white/5 shadow-2xl'
        >
            {/* Ambient Background Glow */}
            <div className='absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full' />
            
            <div className='flex-1 relative z-10'>
                <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6'>
                    <span className='w-1.5 h-1.5 rounded-full bg-primary'></span>
                    <span className='text-[9px] font-black uppercase tracking-widest text-primary'>Monetize Your Assets</span>
                </div>
                
                <h2 className='text-4xl md:text-6xl font-black font-heading mb-6 tracking-tight uppercase leading-none'>
                    Host Your <br />
                    <span className='gradient-text'>Own Car?</span>
                </h2>
                
                <p className='text-white/40 text-sm md:text-lg mb-10 max-w-md font-medium leading-relaxed italic'>
                    Turn your idle vehicle into a source of income. Join our elite community of car owners and start earning today with secure rentals.
                </p>
                
                <button 
                    onClick={() => { navigate('/owner'); window.scrollTo(0,0); }}
                    className='btn-primary'
                >
                    Get Started Now
                </button>
            </div>

            <div className='flex-1 relative z-10 w-full'>
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    <img 
                      src={assets.banner_car_image || assets.main_car} 
                      alt="Luxury Car" 
                      className='w-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]' 
                    />
                </motion.div>
                <div className='absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-primary/20 blur-3xl rounded-full scale-y-50' />
            </div>
        </motion.div>
    </section>
  )
}

export default Banner;
