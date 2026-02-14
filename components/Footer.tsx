
import React from 'react';
import { HomeContent } from '../types';

interface FooterProps {
  contact: HomeContent['contact'];
}

const Footer: React.FC<FooterProps> = ({ contact }) => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-emerald-400 mb-4">আইডিয়াল পাবলিক স্কুল</h3>
            <p className="text-gray-400 leading-relaxed italic">
              "শিক্ষা হোক উন্নত ভবিষ্যতের প্রথম পদক্ষেপ" — আমরা বিশ্বাস করি মানসম্মত শিক্ষাই শিক্ষার্থীর ভবিষ্যৎ গঠনের মূল চাবিকাঠি।
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">যোগাযোগের ঠিকানা</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📍 {contact.address}</li>
              <li>📞 {contact.phone}</li>
              <li>✉️ {contact.email}</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">ভর্তির তথ্য</h4>
            <p className="text-gray-400 mb-4">নার্সারি থেকে দশম শ্রেণী পর্যন্ত ২০২৬ শিক্ষাবর্ষের ভর্তি কার্যক্রম চলমান।</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} আইডিয়াল পাবলিক স্কুল এন্ড কলেজ, যশোর। সর্বস্বত্ব সংরক্ষিত।
        </div>
      </div>
    </footer>
  );
};

export default Footer;
