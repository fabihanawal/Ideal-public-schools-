
import React from 'react';
import { HomeContent } from '../types';

interface HeroProps {
  content: HomeContent['hero'];
  onApplyClick: () => void;
  contact: HomeContent['contact'];
}

const Hero: React.FC<HeroProps> = ({ content, onApplyClick, contact }) => {
  return (
    <div className="relative bg-emerald-900 text-white overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={content.bgImage} 
          alt="School background" 
          className="w-full h-full object-cover opacity-20"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <span className="inline-block px-4 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold mb-4 tracking-wider animate-pulse">
          ✨ ভর্তি চলছে — ২০২৬ শিক্ষাবর্ষ ✨
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          {content.title}
        </h1>
        <p className="text-xl md:text-2xl text-emerald-100 max-w-3xl mb-10 leading-relaxed">
          {content.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onApplyClick}
            className="bg-emerald-500 hover:bg-emerald-400 text-white text-lg font-bold px-10 py-4 rounded-xl transition shadow-lg transform hover:scale-105"
          >
            এখনই আবেদন করুন
          </button>
          <a 
            href="#features" 
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-lg font-bold px-10 py-4 rounded-xl transition border border-white/30 flex items-center justify-center"
          >
            আমাদের সুযোগ-সুবিধা
          </a>
        </div>
        <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-emerald-200">
          <span className="flex items-center gap-1">📍 {contact.address}</span>
          <span className="w-1 h-1 bg-emerald-400 rounded-full hidden sm:block"></span>
          <span className="flex items-center gap-1">📞 {contact.phone}</span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
