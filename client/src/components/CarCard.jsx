import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const CarCard = ({ car }) => {
    const currency = import.meta.env.VITE_CURRENCY || '₹';
    const navigate = useNavigate();
    
    // Safety check for images
    const carImage = car.images && car.images.length > 0 ? car.images[0] : assets.car_icon;
    
    return (
        <motion.div 
            whileHover={{ y: -8, scale: 1.01 }}
            onClick={() => { navigate(`/car-details/${car._id}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
            className='group bg-[#0f172a] rounded-[2rem] overflow-hidden cursor-pointer shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 border border-white/5'
        >
            {/* Image Container */}
            <div className='relative h-64 overflow-hidden'>
                <img 
                    src={carImage} 
                    alt={car.brand} 
                    className='w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110' 
                />
                
                {/* Status Badges */}
                <div className='absolute top-5 left-5 flex flex-col gap-2'>
                    {car.availability ? (
                        <span className='bg-emerald-500/80 backdrop-blur-md text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest'>
                            Available Now
                        </span>
                    ) : (
                        <span className='bg-red-500/80 backdrop-blur-md text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest'>
                            Booked
                        </span>
                    )}
                </div>

                {/* Price Tag Overlay */}
                <div className='absolute bottom-0 left-0 right-0 h-1/2 bg-linear-to-t from-black/80 to-transparent flex items-end p-6'>
                    <div className='flex items-baseline gap-1'>
                        <span className='text-3xl font-black text-white'>{currency}{car.pricePerDay}</span>
                        <span className='text-[10px] font-bold text-white/50 uppercase tracking-widest'>/ Day</span>
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className='p-8'>
                <div className='flex justify-between items-start mb-6'>
                    <div>
                        <h3 className='text-2xl font-black font-heading text-white group-hover:text-primary transition-colors leading-none mb-2'>
                            {car.brand} {car.model}
                        </h3>
                        <div className='flex items-center gap-2'>
                            <span className='text-[10px] font-bold text-primary uppercase tracking-widest'>{car.category}</span>
                            <span className='w-1 h-1 rounded-full bg-white/20'></span>
                            <span className='text-[10px] font-bold text-white/30 uppercase tracking-widest'>{car.year} Model</span>
                        </div>
                    </div>
                </div>

                {/* Specs Grid - Perfect Placing */}
                <div className='grid grid-cols-2 gap-y-5 gap-x-8 mb-8'>
                    <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5'>
                            <img src={assets.users_icon} alt="" className='h-4 w-4 opacity-70' />
                        </div>
                        <div>
                            <p className='text-[8px] font-bold text-white/30 uppercase tracking-widest leading-none mb-1'>Seats</p>
                            <p className='text-xs font-black text-white/80'>{car.seatingCapacity || 5} Pax</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5'>
                            <img src={assets.fuel_icon} alt="" className='h-4 w-4 opacity-70' />
                        </div>
                        <div>
                            <p className='text-[8px] font-bold text-white/30 uppercase tracking-widest leading-none mb-1'>Fuel</p>
                            <p className='text-xs font-black text-white/80'>{car.fuelType}</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5'>
                            <img src={assets.car_icon} alt="" className='h-4 w-4 opacity-70' />
                        </div>
                        <div>
                            <p className='text-[8px] font-bold text-white/30 uppercase tracking-widest leading-none mb-1'>Shift</p>
                            <p className='text-xs font-black text-white/80'>{car.transmission}</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5'>
                            <img src={assets.location_icon} alt="" className='h-4 w-4 opacity-70' />
                        </div>
                        <div className='overflow-hidden'>
                            <p className='text-[8px] font-bold text-white/30 uppercase tracking-widest leading-none mb-1'>Hub</p>
                            <p className='text-xs font-black text-white/80 truncate'>{car.location}</p>
                        </div>
                    </div>
                </div>

                {/* Action Footer */}
                <div className='flex items-center justify-between pt-6 border-t border-white/5'>
                    <div className='flex items-center gap-1.5'>
                        {[1, 2, 3, 4, 5].map(i => (
                            <img key={i} src={assets.star_icon} className='h-3 w-3 brightness-200' alt="rating" />
                        ))}
                        <span className='text-[10px] font-bold text-white/30 ml-1'>(4.9)</span>
                    </div>
                    <div className='flex items-center gap-2 group/link'>
                        <span className='text-[10px] font-black uppercase tracking-[0.2em] text-primary group-hover/link:text-white transition-colors'>
                            Rent Now
                        </span>
                        <div className='w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover/link:bg-primary transition-all'>
                            <img src={assets.arrow_icon} className='h-2.5 w-2.5 rotate-[315deg] brightness-200' alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default CarCard;
