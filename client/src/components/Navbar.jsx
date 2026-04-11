import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAppContext } from "../context/AppContext";

const menulinks = [
  { name: "Home", path: "/" },
  { name: "Cars", path: "/cars" },
  { name: "My Bookings", path: "/my-bookings" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" }
];

const Navbar = ({ setShowLogin }) => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { userData, logout } = useAppContext();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    Promise.resolve().then(() => setOpen(false));
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        scrolled ? "bg-background/80 backdrop-blur-xl py-3 border-b border-white/5 shadow-2xl" : "bg-transparent py-6"
      } px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between`}
    >
      <Link to="/" className='flex items-center gap-3 group'>
        <span className='text-xl md:text-2xl font-black font-heading tracking-tighter text-white uppercase transition-transform group-hover:scale-105'>
            Idle<span className='text-primary'>Wheels</span>
        </span>
      </Link>

      <div className="hidden lg:flex items-center gap-8">
        {menulinks.map((link, index) => (
          <Link 
            to={link.path} 
            key={index} 
            className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all relative py-2 ${
              location.pathname === link.path ? "text-primary" : "text-white/60 hover:text-white"
            }`}
          >
            {link.name}
            {location.pathname === link.path && (
              <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full" />
            )}
          </Link>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-6">
        {userData ? (
          <div className="flex items-center gap-5">
            <Link to="/owner" className="btn-primary !px-5 !py-2 !text-[9px] premium-shadow">
                Partner Portal
            </Link>
            <Link title="My Bookings" to="/my-bookings" className="w-9 h-9 rounded-xl glass border-white/10 flex items-center justify-center overflow-hidden premium-shadow">
                <img src={userData?.profilePicture || assets.user_profile} alt="Profile" className="w-full h-full object-cover" />
            </Link>
            <button onClick={logout} className="text-[9px] font-black uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors">
                Logout
            </button>
          </div>
        ) : (
          <button onClick={() => setShowLogin(true)} className="btn-primary !px-8 !py-3">
            Sign In
          </button>
        )}
      </div>

      <button className='lg:hidden' onClick={() => setOpen(!open)}>
        <img src={open ? assets.close_icon : assets.menu_icon} alt="Toggle" className="w-6 h-6 invert" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="fixed inset-y-0 right-0 w-full max-w-[280px] bg-background/95 backdrop-blur-2xl border-l border-white/5 p-8 flex flex-col z-[1001]"
          >
             <div className="flex justify-between items-center mb-12">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Menu</span>
                <button onClick={() => setOpen(false)}><img src={assets.close_icon} alt="Close" className="w-5 h-5 invert" /></button>
             </div>
             <nav className="flex flex-col gap-6">
                {menulinks.map((link, index) => (
                  <Link to={link.path} onClick={() => setOpen(false)} key={index} className="text-2xl font-black uppercase text-white hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                ))}
                <div className="h-px bg-white/5 my-4" />
                {userData ? (
                   <div className="flex flex-col gap-6 mt-2">
                     <Link to="/owner" onClick={() => setOpen(false)} className="btn-primary w-full text-center py-4">Partner Portal</Link>
                     <button onClick={() => { logout(); setOpen(false); }} className="text-left text-red-500/70 hover:text-red-500 font-black uppercase tracking-widest text-xs transition-colors">Logout</button>
                   </div>
                ) : (
                   <button onClick={() => { setShowLogin(true); setOpen(false); }} className="btn-primary w-full py-4 mt-2">Sign In</button>
                )}
             </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;