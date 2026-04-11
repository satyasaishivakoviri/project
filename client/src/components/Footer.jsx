import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-background text-white pt-32 pb-12 px-6 md:px-16 lg:px-24 xl:px-32 border-t border-white/5 relative overflow-hidden">
        {/* Ambient glow footer */}
        <div className='absolute bottom-0 left-0 w-full h-1/2 bg-primary/5 blur-[120px] pointer-events-none' />

        <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-12">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-3 mb-8">
                        <span className="text-3xl font-black tracking-tighter font-heading uppercase">
                            IDLE<span className="text-primary">WHEELS</span>
                        </span>
                    </div>
                    <p className="text-white/40 max-w-sm mb-10 leading-relaxed font-medium">
                        Redefining the gold standard of premium car rentals. We provide world-class automobiles and unparalleled luxury service for your most distinguished journeys.
                    </p>
                    <div className="flex gap-4">
                        {['facebook', 'twitter', 'instagram'].map((platform) => (
                            <motion.a 
                                whileHover={{ y: -5, backgroundColor: 'rgba(99, 102, 241, 0.2)' }}
                                key={platform} 
                                href="#" 
                                className="w-12 h-12 rounded-2xl glass border-white/10 flex items-center justify-center transition-all"
                            >
                                <img src={assets[`${platform}_logo`]} alt={platform} className="w-5 h-5 invert" />
                            </motion.a>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-8">Quick Links</h4>
                    <ul className="flex flex-col gap-5 text-white/50 font-bold text-sm">
                        <li><a href="/" className="hover:text-primary transition-all">Home Overview</a></li>
                        <li><a href="/cars" className="hover:text-primary transition-all">Explore Fleet</a></li>
                        <li><a href="/my-bookings" className="hover:text-primary transition-all">Manage Bookings</a></li>
                        <li><a href="/owner" className="hover:text-primary transition-all">Partner Portal</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-8">Contact Concierge</h4>
                    <ul className="flex flex-col gap-5 text-white/50 font-bold text-sm">
                        <li className="flex items-center gap-4">
                            <span className="w-8 h-8 rounded-lg glass flex items-center justify-center text-[10px] text-primary">E</span>
                            concierge@idlewheels.com
                        </li>
                        <li className="flex items-center gap-4">
                            <span className="w-8 h-8 rounded-lg glass flex items-center justify-center text-[10px] text-primary">P</span>
                            +91 (800) 123-4567
                        </li>
                        <li className="flex items-center gap-4">
                            <span className="w-8 h-8 rounded-lg glass flex items-center justify-center text-[10px] text-primary">L</span>
                            Visakhapatnam, Andhra
                        </li>
                    </ul>
                </div>
            </div>

            <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-white/20 text-[10px] font-black uppercase tracking-widest">
                <p>© 2026 IDLEWHEELS. Crafted for Excellence by Team IdleWheels.</p>
                <div className="flex gap-10">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Cookies</a>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer;
