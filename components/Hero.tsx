import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Eye, Mail } from 'lucide-react';
import ThreeBrain from './ThreeBrain';

const Hero: React.FC = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  const phrases = [
    "Generative AI",
    "LLM Engineering",
    "Computer Vision",
    "AI Video Generation"
  ];

  useEffect(() => {
    const currentPhrase = phrases[textIndex];
    const typeSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText !== currentPhrase) {
        setDisplayedText(currentPhrase.substring(0, displayedText.length + 1));
      } else if (isDeleting && displayedText !== '') {
        setDisplayedText(currentPhrase.substring(0, displayedText.length - 1));
      } else if (!isDeleting && displayedText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % phrases.length);
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, textIndex, phrases]);

  return (
    <section id="hero" className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#0D1117]">
      {/* 3D Background */}
      <ThreeBrain />
      
      {/* Overlay Gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-[#0D1117]/50 z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1.5 mb-6 border border-cyan-500/30 rounded-full bg-cyan-500/10 backdrop-blur-sm">
            <span className="text-cyan-400 font-mono text-sm tracking-wide">AVAILABLE FOR WORK</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-4">
            Sri Darshan <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">Neethipudi</span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-300 font-light mb-6">
            Gen AI | Machine Learning | Junior Software Engineer
          </h2>

          <div className="h-8 mb-8">
            <span className="text-2xl md:text-3xl font-mono text-purple-400">
              {displayedText}
            </span>
            <span className="animate-pulse text-purple-400 text-3xl">|</span>
          </div>

          <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
            “Building intelligent systems that see, think, and create.”
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#projects" className="group relative px-8 py-3 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105">
              <span className="relative z-10 flex items-center gap-2">
                <Eye size={18} /> View Projects
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            
            <a 
              href="https://drive.google.com/file/d/1yFdhYiuw36mp4a74DI8gmVRKPHeeEvYf/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group px-8 py-3 bg-transparent border border-gray-600 text-white font-bold rounded-full hover:border-cyan-400 hover:text-cyan-400 transition-all flex items-center gap-2"
            >
              <Download size={18} /> Resume
            </a>

            <a href="#contact" className="group px-8 py-3 bg-transparent border border-gray-600 text-white font-bold rounded-full hover:border-purple-500 hover:text-purple-500 transition-all flex items-center gap-2">
              <Mail size={18} /> Contact Me
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="text-gray-500 w-8 h-8" />
      </motion.div>
    </section>
  );
};

export default Hero;