import React, { useState, useMemo } from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CarCard from '../components/CarCard';
import Map from '../components/Map';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const Cars = () => {
  const { cars } = useAppContext();
  const [input, setInput] = useState("");
  const [selectedCar, setSelectedCar] = useState(null);
  
  const filteredCars = useMemo(() => {
    if (!cars) return [];
    return cars.filter(car => 
      car.brand.toLowerCase().includes(input.toLowerCase()) || 
      car.model.toLowerCase().includes(input.toLowerCase()) ||
      car.location.toLowerCase().includes(input.toLowerCase())
    );
  }, [input, cars]);

  const handleMarkerClick = (car) => {
    setSelectedCar(car);
    const element = document.getElementById(`car-${car._id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className='bg-background min-h-screen pt-32 transition-colors duration-500'>
      {/* Header Section - Stabilized Spacing */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className='flex flex-col items-center py-16 px-6'
      >
        <Title title='Explore Our Fleet' subTitle='Curated premium rentals for your distinguished travels.' />
        
        <div className='mt-12 w-full max-w-2xl relative group'>
          <div className='absolute inset-0 bg-primary/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700'></div>
          <div className='relative flex items-center glass px-6 h-16 rounded-2xl border-white/5 shadow-2xl'>
            <img src={assets.search_icon} alt="" className='w-5 h-5 mr-4 opacity-40' />
            <input 
              type="text" 
              placeholder='Search brand, model, or city...' 
              className='w-full h-full outline-none bg-transparent font-medium placeholder:text-white/20 text-lg text-white' 
              onChange={(e) => setInput(e.target.value)} 
              value={input} 
            />
            <div className='w-10 h-10 glass rounded-xl flex items-center justify-center border-white/10'>
              <img src={assets.filter_icon} alt="" className='w-4 h-4 opacity-50' />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content: Split View - Perfect Placing */}
      <div className='px-6 md:px-16 lg:px-24 xl:px-32 pb-32 mt-8'>
        <div className='flex flex-col lg:flex-row gap-12'>
          
          {/* Left Side: Car List */}
          <div className='w-full lg:w-3/5 lg:max-h-[85vh] lg:overflow-y-auto pr-4 custom-scrollbar flex flex-col'>
            <div className='flex items-center justify-between mb-10'>
              <div className='flex flex-col'>
                <h2 className='text-3xl font-black font-heading tracking-tighter uppercase'>
                  {filteredCars.length} <span className='text-white/20 font-bold'>Cars Found</span>
                </h2>
                <div className='w-10 h-1 bg-primary/30 rounded-full mt-2'></div>
              </div>
              
              <div className='flex gap-3'>
                <select className='glass px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest outline-none border-white/5 text-white/60'>
                  <option>Newest First</option>
                  <option>Price: Low—High</option>
                  <option>Price: High—Low</option>
                </select>
              </div>
            </div>

            <AnimatePresence mode='popLayout'>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-8'>
                {filteredCars.map((car, index) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    key={car._id} 
                    id={`car-${car._id}`}
                    onMouseEnter={() => setSelectedCar(car)}
                  >
                    <CarCard car={car} />
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>

            {filteredCars.length === 0 && (
              <div className='text-center py-40 glass rounded-[2.5rem] border-white/5'>
                <p className='text-lg font-bold text-white/20 uppercase tracking-widest'>No matches in the current vault.</p>
              </div>
            )}
          </div>

          {/* Right Side: Map - Sticky Anchor */}
          <div className='w-full lg:w-2/5 h-[400px] lg:h-[85vh] sticky top-32'>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className='w-full h-full'
            >
              <Map 
                cars={filteredCars} 
                selectedCar={selectedCar} 
                onMarkerClick={handleMarkerClick}
              />
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Cars;
