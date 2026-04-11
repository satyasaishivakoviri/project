import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GlobalBackButton = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Do not show on the absolute home page
    if (location.pathname === '/') return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, x: -60, rotate: -45 }}
                animate={{ 
                    opacity: 1, 
                    x: 0, 
                    rotate: 0,
                    transition: {
                        type: "spring",
                        stiffness: 260,
                        damping: 20
                    }
                }}
                exit={{ opacity: 0, x: -60, rotate: -45 }}
                className='fixed top-[100px] left-8 xl:left-12 z-[9000]'
            >
                <motion.button 
                    whileHover={{ 
                        scale: 1.1,
                        boxShadow: "0 0 50px rgba(99, 102, 241, 0.4)",
                    }}
                    whileTap={{ scale: 0.9 }}
                    // Breathing pulse animation
                    animate={{
                        scale: [1, 1.03, 1],
                        transition: {
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }
                    }}
                    onClick={() => navigate(-1)}
                    className='relative w-11 h-11 flex items-center justify-center glass border border-white/10 rounded-full group transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.4)] overflow-hidden'
                >
                    {/* Shimmer Effect */}
                    <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]' />
                    
                    <ArrowLeft 
                        className='w-5 h-5 text-white/50 group-hover:text-white group-hover:-translate-x-0.5 transition-all duration-300 relative z-10' 
                        strokeWidth={2.5} 
                    />

                    {/* Tooltip */}
                    <span className='absolute left-full ml-4 px-3 py-1 bg-black/80 backdrop-blur-md rounded-lg text-[10px] font-black uppercase tracking-widest text-white/40 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/5'>
                        Back to Previous
                    </span>
                </motion.button>
            </motion.div>
        </AnimatePresence>
    )
}

export default GlobalBackButton;
