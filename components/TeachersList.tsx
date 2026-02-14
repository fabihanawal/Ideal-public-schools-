
import React from 'react';
import { TeacherItem } from '../types';

interface TeachersListProps {
  teachers: TeacherItem[];
}

const TeachersList: React.FC<TeachersListProps> = ({ teachers }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {teachers.length === 0 ? (
        <div className="col-span-full py-20 text-center text-gray-400 italic">
          কোনো তথ্য যুক্ত করা হয়নি।
        </div>
      ) : (
        teachers.map((teacher) => (
          <div key={teacher.id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
            <div className="aspect-[4/5] bg-gray-100 overflow-hidden relative">
              <img 
                src={teacher.photo || 'https://via.placeholder.com/400x500?text=No+Photo'} 
                alt={teacher.name} 
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
            </div>
            <div className="p-6 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-1">{teacher.name}</h3>
              <p className="text-emerald-600 font-bold text-sm mb-4 uppercase tracking-wider">{teacher.designation}</p>
              <div className="h-1 w-12 bg-emerald-500 mx-auto rounded-full mb-4"></div>
              <p className="text-gray-600 text-sm leading-relaxed">{teacher.details}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default TeachersList;
