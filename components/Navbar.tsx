
import React from 'react';
import { ViewMode } from '../types';

interface NavbarProps {
  setView: (view: ViewMode) => void;
  currentView: ViewMode;
}

const Navbar: React.FC<NavbarProps> = ({ setView, currentView }) => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer" 
              onClick={() => setView(ViewMode.HOME)}
            >
              <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-2xl mr-3 shadow-inner">
                IP
              </div>
              <div className="hidden sm:block">
                <span className="text-emerald-800 font-bold text-xl block leading-tight">আইডিয়াল পাবলিক</span>
                <span className="text-emerald-600 text-sm block">স্কুল এন্ড কলেজ, যশোর</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setView(ViewMode.HOME)}
              className={`${currentView === ViewMode.HOME ? 'text-emerald-600' : 'text-gray-600'} hover:text-emerald-500 px-3 py-2 rounded-md text-sm font-medium`}
            >
              মূল পাতা
            </button>
            <button 
              onClick={() => setView(ViewMode.APPLY)}
              className="bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-emerald-700 transition shadow-md"
            >
              ভর্তি আবেদন
            </button>
            <button 
              onClick={() => setView(ViewMode.ADMIN)}
              className={`${currentView === ViewMode.ADMIN ? 'text-emerald-600' : 'text-gray-500'} hover:text-emerald-500 px-3 py-2 text-sm font-medium`}
            >
              অ্যাডমিন
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
