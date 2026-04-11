import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';
import Title from '../components/Title';

const About = () => {
    return (
        <div className='page-container'>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className='flex flex-col items-center text-center mb-24'
            >
                <Title 
                    title="Redefining Mobility" 
                    subTitle="Idle Wheels is more than a rental platform. We are a community-driven ecosystem designed to transform the way we think about vehicle ownership." 
                />
            </motion.div>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center mb-32'>
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className='relative'
                >
                    <div className='aspect-square rounded-[2rem] overflow-hidden premium-shadow border border-white/5'>
                        <img src={assets.car_image4} alt="Luxury Car" className='w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000' />
                    </div>
                    <div className='absolute -bottom-6 -right-6 glass p-6 md:p-8 rounded-2xl max-w-[200px] md:max-w-xs border-white/10'>
                        <h3 className='text-3xl font-black mb-1'>500+</h3>
                        <p className='text-[10px] font-bold uppercase tracking-widest text-white/30'>Premium Fleets Listed</p>
                    </div>
                </motion.div>

                <div className='space-y-12'>
                    <div className='space-y-4'>
                        <h2 className='text-3xl md:text-5xl font-black font-heading tracking-tighter uppercase'>Our Mission</h2>
                        <p className='text-white/40 text-base md:text-lg font-medium leading-relaxed'>
                            To democratize luxury travel by providing a secondary marketplace for high-end vehicle owners and enthusiasts. We believe every car has a story, and every journey should be legendary.
                        </p>
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6'>
                        {[
                            { title: 'Affordability', desc: 'Luxury experiences at a fraction of the cost.' },
                            { title: 'Reliability', desc: 'Thoroughly verified cars and owners.' },
                            { title: 'Technology', desc: 'Seamless booking and real-time mapping.' },
                            { title: 'Community', desc: 'Building trust through transparent reviews.' }
                        ].map((item, index) => (
                            <div key={index} className='glass p-5 rounded-2xl border-white/5'>
                                <h4 className='text-xs font-black uppercase tracking-widest text-primary mb-2'>{item.title}</h4>
                                <p className='text-[10px] font-bold text-white/30 leading-normal'>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className='glass p-10 md:p-20 rounded-[3rem] text-center border-white/5 bg-primary/2 relative overflow-hidden'
            >
                <div className='absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-transparent opacity-50' />
                <h2 className='text-3xl md:text-5xl font-black font-heading mb-10 uppercase tracking-tighter relative z-10'>Ready to Join the Revolution?</h2>
                <div className='flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10'>
                    <button className='btn-primary w-full sm:w-auto h-16 px-12'>Browse Fleet</button>
                    <button className='w-full sm:w-auto px-12 h-16 glass rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all'>Contact Us</button>
                </div>
            </motion.div>
        </div>
    );
};

export default About;
