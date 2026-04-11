import React, { useState, useEffect, useCallback } from 'react';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { Link } from 'react-router-dom';

const MyBookings = () => {
  const { userData, backendUrl, token } = useAppContext();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const currency = import.meta.env.VITE_CURRENCY || '₹';

  const fetchMyBookings = useCallback(async () => {
    if (!userData) return;
    try {
      const response = await axios.get(`${backendUrl}/api/booking/user/${userData.id}`, {
        headers: { token }
      });
      if (response.data.success) {
        setBookings(response.data.bookings.reverse());
      }
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
    setLoading(false);
  }, [backendUrl, token, userData]);

  const cancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    try {
        const response = await axios.post(`${backendUrl}/api/booking/cancel`, { bookingId }, {
            headers: { token }
        });
        if (response.data.success) {
            alert("Booking cancelled successfully.");
            fetchMyBookings();
        }
    } catch (error) {
        console.error(error);
        alert("Error cancelling booking.");
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => fetchMyBookings());
  }, [fetchMyBookings]);

  if (!userData) {
      return (
          <div className='page-container flex flex-col items-center justify-center text-center'>
              <div className='w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-8 border border-white/5'>
                  <img src={assets.logo} alt="" className='w-10 opacity-20 grayscale' />
              </div>
              <h1 className='text-3xl font-black mb-4 uppercase tracking-tighter'>Access Restricted</h1>
              <p className='text-white/40 mb-10 max-w-xs font-medium'>Please authenticate to access your personal concierge dashboard and active rentals.</p>
              <Link to="/" className='btn-primary'>Return Home</Link>
          </div>
      );
  }

  return (
    <div className='page-container'>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className='mb-16'
      >
        <Title title='My Bookings' subTitle='Manage your upcoming and past rentals in your private dashboard.' align="left"/>
      </motion.div>

      {loading ? (
          <div className='py-32 flex justify-center'>
              <div className='w-10 h-10 border-4 border-primary border-t-transparent animate-spin rounded-full'></div>
          </div>
      ) : bookings.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className='glass p-16 md:p-24 rounded-[3rem] text-center border-white/5 bg-white/[0.01]'
          >
              <div className='w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-primary/10'>
                 <img src={assets.car_icon} alt="" className='w-10 opacity-30 invert' />
              </div>
              <h3 className='text-2xl font-black mb-3 uppercase tracking-tighter'>No active bookings</h3>
              <p className='text-white/30 mb-10 max-w-sm mx-auto font-medium'>You haven't reserved any luxury wheels yet. Ready to start your next legendary journey?</p>
              <Link to="/cars" className='btn-primary px-12 h-16 inline-flex items-center justify-center'>Explore Collections</Link>
          </motion.div>
      ) : (
        <div className='space-y-8'>
          {bookings.map((booking, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={booking._id} 
              className='glass overflow-hidden rounded-[2.5rem] border-white/5 flex flex-col md:flex-row group hover:border-primary/20 transition-all duration-500'
            >
              <div className='md:w-1/3 aspect-video md:aspect-auto relative'>
                <img src={booking.car?.images?.[0] || booking.car?.image || assets.car_image1} alt="" className='w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110' />
                <div className='absolute inset-0 bg-linear-to-r from-black/40 to-transparent' />
              </div>

              <div className='flex-1 p-8 md:p-10 flex flex-col md:flex-row gap-8'>
                <div className='flex-1 space-y-6'>
                    <div>
                        <div className='flex items-center gap-3 mb-4'>
                            <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] rounded-full border ${
                                booking.status === 'Confirmed' ? 'border-green-500/20 bg-green-500/10 text-green-400' : 
                                booking.status === 'Cancelled' ? 'border-red-500/20 bg-red-500/10 text-red-400' : 'border-primary/20 bg-primary/10 text-primary'
                            }`}>
                                {booking.status}
                            </span>
                            <span className='text-[10px] font-bold uppercase tracking-widest text-white/20 px-3 py-1 bg-white/5 rounded-full'>REF: {booking._id.slice(-8)}</span>
                        </div>
                        <h3 className='text-3xl font-black font-heading tracking-tighter uppercase mb-2'> {booking.car?.brand} {booking.car?.model}</h3>
                        <p className='text-white/30 text-xs font-bold uppercase tracking-widest'>{booking.car?.year} • {booking.car?.fuelType || booking.car?.fuel_type} • {booking.car?.location}</p>
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        <div className='bg-white/[0.03] p-5 rounded-2xl border border-white/5'>
                            <p className='text-[8px] font-black uppercase tracking-widest text-primary mb-2'>Rental Window</p>
                            <p className='font-bold text-sm text-white/80'>{new Date(booking.pickupDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric'})} — {new Date(booking.returnDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric'})}</p>
                        </div>
                        <div className='bg-white/[0.03] p-5 rounded-2xl border border-white/5'>
                            <p className='text-[8px] font-black uppercase tracking-widest text-primary mb-2'>Concierge Hub</p>
                            <p className='font-bold text-sm text-white/80'>{booking.pickupLocation}</p>
                        </div>
                    </div>
                </div>

                <div className='md:w-56 flex flex-col justify-between items-end md:border-l border-white/5 md:pl-10'>
                    <div className='text-right'>
                        <p className='text-[9px] font-black uppercase tracking-widest text-white/20 mb-2'>Consolidated Total</p>
                        <h4 className='text-4xl font-black text-white font-heading tracking-tighter'>{currency}{booking.totalPrice || booking.price}</h4>
                    </div>

                    <div className='flex flex-col items-end gap-3 w-full'>
                        <button className='w-full py-3 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all border border-white/5'>View Details</button>
                        {booking.status === 'Confirmed' && (
                            <button 
                                onClick={() => cancelBooking(booking._id)}
                                className='text-[9px] font-black text-red-500/40 hover:text-red-500 transition-colors uppercase tracking-[0.2em] mt-2'
                            >
                                Cancel Booking
                            </button>
                        )}
                    </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
