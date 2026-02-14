
import React from 'react';
import { FeatureItem, ViewMode } from '../types';

interface FeaturesProps {
  features: FeatureItem[];
  onFeatureClick?: (view: ViewMode | undefined) => void;
}

const Features: React.FC<FeaturesProps> = ({ features, onFeatureClick }) => {
  return (
    <section id="features" className="py-20 bg-white rounded-2xl p-6 md:p-12 border border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
            কেন আমাদের প্রতিষ্ঠান সেরা?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            মানসম্মত শিক্ষা ও সুশৃঙ্খল পরিবেশই আমাদের মূল শক্তি।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              onClick={() => onFeatureClick?.(f.viewLink)}
              className={`flex gap-6 p-6 border border-gray-50 rounded-2xl transition-all bg-gray-50/30 group ${f.viewLink ? 'cursor-pointer hover:shadow-lg hover:border-emerald-200' : ''}`}
            >
              <div className="text-4xl group-hover:scale-110 transition-transform flex-shrink-0">
                {f.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-800 mb-2 flex items-center gap-2">
                  {f.title}
                  {f.viewLink && <span className="text-xs bg-emerald-100 text-emerald-600 px-2 py-1 rounded">বিস্তারিত</span>}
                </h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
