import { motion } from 'motion/react';
import heroImage from '@/assets/fondo.jpg';
import '@/styles/Hero.css';

export function Hero() {
  return (
    <div className="relative pt-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-0 w-96 h-96 bg-yellow-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative container mx-auto px-4 py-20">
        {/* Hero Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hero-container"
        >
          {/* Image */}
          <img 
            src={heroImage} 
            alt="Beybladers" 
            className="w-full h-auto"
          />

          {/* Overlay with title */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex items-center justify-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hero-title"
            >
              Los Bladers Guatemala
            </motion.h1>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
