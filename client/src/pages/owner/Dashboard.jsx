import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import axios from 'axios';
import { motion } from 'framer-motion';
import { assets } from '../../assets/assets';

const Dashboard = () => {
  const { userData, backendUrl, token, cars } = useAppContext();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const currency = import.meta.env.VITE_CURRENCY;

  const fetchStats = useCallback(async () => {
    if (!userData) return;
    try {
        const response = await axios.get(`${backendUrl}/api/booking/list`, {
            headers: { token }
        });
        if (response.data.success) {
            const ownerBookings = response.data.bookings.filter(b => 
                b.car?.owner === userData.id || b.car?.owner?._id === userData.id
            );
            setBookings(ownerBookings);
        }
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
    }
    setLoading(false);
  }, [backendUrl, token, userData]);

  useEffect(() => {
    Promise.resolve().then(() => fetchStats());
  }, [fetchStats]);

  const stats = useMemo(() => {
    const userCarsCount = cars.filter(c => c.owner === userData?.id || c.owner?._id === userData?.id).length;
    bookings.reduce((acc, b) => acc + (b.totalPrice || 0), 0);
    const pending = bookings.filter(b => b.status === 'Pending').length;
    const confirmed = bookings.filter(b => b.status === 'Confirmed').length;

    return [
        { title: "Total Fleet", value: userCarsCount, icon: assets.carIconColored, color: 'primary' },
        { title: "Reservations", value: bookings.length, icon: assets.listIconColored, color: 'blue' },
        { title: "Pending", value: pending, icon: assets.cautionIconColored, color: 'yellow' },
        { title: "Confirmed", value: confirmed, icon: assets.tick_icon, color: 'green' }
    ];
  }, [cars, bookings, userData]);

  return (
    <div className='flex-1 h-screen overflow-y-auto custom-scrollbar'>
      <div className='px-6 pt-12 pb-20 md:px-10 lg:px-16 max-w-7xl mx-auto'>
      <Title title="Fleet Overview" subTitle="Comprehensive insights into your vehicle performance and rental analytics." />
      
      {loading ? (
        <div className='py-20 flex justify-center'>
            <div className='w-10 h-10 border-4 border-primary border-t-transparent animate-spin rounded-full'></div>
        </div>
      ) : (
        <div className='space-y-12 mt-8'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                {stats.map((stat, index) => (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        key={index} 
                        className='glass p-6 rounded-3xl border-white/5 premium-shadow flex items-center justify-between group hover:border-primary/30 transition-all duration-500'
                    >
                        <div>
                            <p className='text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1'>{stat.title}</p>
                            <h2 className='text-3xl font-black font-heading'>{stat.value}</h2>
                        </div>
                        <div className='w-14 h-14 bg-white/[0.03] rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors'>
                            <img src={stat.icon} alt="" className='w-6 h-6' />
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                <div className='lg:col-span-2 glass p-8 rounded-[2.5rem] border-white/5'>
                    <div className='flex items-center justify-between mb-8'>
                        <h3 className='text-xl font-bold font-heading'>Recent Activity</h3>
                        <button className='text-xs font-bold uppercase tracking-widest text-primary hover:underline'>View Full Report</button>
                    </div>
                    {bookings.length === 0 ? (
                        <p className='text-muted-foreground text-center py-10'>No recent activities recorded.</p>
                    ) : (
                        <div className='space-y-4'>
                            {bookings.slice(0, 4).map((booking, index) => (
                                <div key={index} className='flex items-center justify-between p-4 bg-white/[0.02] rounded-2xl border border-white/5'>
                                    <div className='flex items-center gap-4'>
                                        <div className='w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center font-bold text-primary'>
                                            {booking.car?.brand[0]}
                                        </div>
                                        <div>
                                            <p className='font-bold text-sm'>{booking.car?.brand} {booking.car?.model}</p>
                                            <p className='text-[10px] text-white/30 uppercase'>{new Date(booking.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className='text-right'>
                                        <p className='font-bold text-primary'>{currency}{booking.totalPrice}</p>
                                        <p className='text-[10px] text-white/30 uppercase'>{booking.status}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className='glass p-8 rounded-[2.5rem] border-white/5 flex flex-col justify-center items-center text-center'>
                    <div className='w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6'>
                        <span className='text-3xl font-black text-green-500'>₹</span>
                    </div>
                    <p className='text-xs font-bold uppercase tracking-widest text-white/30 mb-2'>Projected Earnings</p>
                    <h2 className='text-5xl font-black font-heading text-white mb-2'>
                        {currency}{bookings.reduce((acc, b) => acc + (b.totalPrice || 0), 0)}
                    </h2>
                    <p className='text-xs text-muted-foreground'>Total revenue from confirmed bookings</p>
                </div>
            </div>
        </div>
      )}
      </div>
    </div>
  );
}

export default Dashboard;
