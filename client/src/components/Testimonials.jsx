import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';
import Title from './Title';

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Business Consultant",
    image: assets.testimonial_image_1 || assets.user_profile,
    text: "The experience with Idle Wheels was absolutely seamless. The premium fleet selection is unmatched, and the glass-clear booking process made my business trip effortless."
  },
  {
    name: "Ishani Verma",
    role: "Adventure Enthusiast",
    image: assets.testimonial_image_2 || assets.user_profile,
    text: "I listed my SUV on Idle Wheels and the verification process gave me so much peace of mind. The dynamic tracking and excellent customer support are top-notch."
  }
];

const Testimonials = () => {
  return (
    <section className='section-spacing px-6 md:px-16 lg:px-24 xl:px-32 bg-background relative'>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className='flex flex-col items-center mb-24'
      >
        <Title 
          title="Voice of our Members" 
          subTitle="Join thousands of satisfied users who have redefined their journey with our premium vehicle ecosystem." 
        />
      </motion.div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto'>
        {testimonials.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            className='glass p-12 rounded-[3.5rem] border-white/5 relative overflow-hidden group hover:border-primary/20 transition-all duration-500'
          >
            {/* Elegant Quote Icon */}
            <div className='absolute top-10 right-12 opacity-[0.05] pointer-events-none'>
                <svg className="w-20 h-20 text-indigo-400" fill="currentColor" viewBox="0 0 32 32">
                    <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H6c0-2.2 1.8-4 4-4V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-8c0-2.2 1.8-4 4-4V8z"/>
                </svg>
            </div>

            <p className='text-xl md:text-2xl font-medium italic mb-12 relative z-10 leading-[1.6] text-white/70'>
               "{item.text}"
            </p>
            
            <div className='flex items-center gap-5 relative z-10'>
                <div className='w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-primary/50 transition-all'>
                    <img 
                        src={item.image} 
                        alt={item.name} 
                        className='w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110' 
                    />
                </div>
                <div>
                    <h4 className='font-black font-heading text-xl uppercase tracking-tighter text-white'>{item.name}</h4>
                    <p className='text-[10px] font-bold uppercase tracking-[0.2em] text-primary'>{item.role}</p>
                </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
