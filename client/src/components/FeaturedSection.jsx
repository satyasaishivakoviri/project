import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import Title from './Title';
import { assets } from '../assets/assets';
import CarCard from './CarCard';

const FeaturedSection = () => {
  const { cars } = useAppContext();
  const navigate = useNavigate();

  if (!cars) return null;

  return (
    <section className='section-spacing px-6 md:px-16 lg:px-24 xl:px-32 bg-background relative overflow-hidden'>
        {/* Subtle background glow */}
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/2 opacity-20 blur-[150px] pointer-events-none' />

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className='flex flex-col items-center text-center max-w-3xl mx-auto'
        >
            <Title 
              title="Featured Fleet" 
              subTitle="Explore our hand-picked selection of premium automobiles. Find the perfect match for your next distinguished journey." 
            />
        </motion.div>

        {cars.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mt-24 mb-24'>
                {
                    cars.slice(0, 3).map((car, index) => (
                        <motion.div 
                            key={car._id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ 
                                duration: 0.8, 
                                delay: index * 0.15,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                        >
                            <CarCard car={car} />
                        </motion.div>
                    ))
                }
            </div>
        ) : (
            <div className='text-center py-40 glass rounded-[3rem] my-20 border-white/5'>
                <p className='text-white/30 font-black uppercase tracking-widest text-lg'>Discover our upcoming premium additions soon.</p>
            </div>
        )}

        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className='flex justify-center'
        >
            <button 
                onClick={()=> {navigate('/cars'); window.scrollTo({top: 0, behavior: 'smooth'})}} 
                className='btn-secondary group flex items-center gap-4 px-12 py-5'
            >
                View Full Collection 
                <div className='w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary transition-all'>
                    <img src={assets.arrow_icon} alt="arrow" className='h-3 w-3 rotate-[315deg] brightness-200' />
                </div>
            </button>
        </motion.div>
    </section>
  )
}

export default FeaturedSection;
