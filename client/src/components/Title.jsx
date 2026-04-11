import React from 'react'
import { motion } from 'framer-motion'

const Title = ({ title, subTitle, align = "center" }) => {
  return (
    <div className={`flex flex-col ${align === "left" ? "items-start text-left" : "items-center text-center"} w-full mb-12`}>
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className='flex flex-col'
        >
            <h2 className='text-3xl md:text-5xl font-black font-heading tracking-tighter mb-4 gradient-text uppercase'>
              {title}
            </h2>
            <div className={`w-20 h-1 bg-primary/30 rounded-full mb-6 ${align === "left" ? "mr-auto" : "mx-auto"}`}>
                <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                />
            </div>
        </motion.div>
        
        <p className='text-white/40 text-sm md:text-base font-medium max-w-2xl leading-relaxed'>
          {subTitle}
        </p>
    </div>
  )
}

export default Title;
