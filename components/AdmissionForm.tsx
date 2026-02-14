
import React, { useState } from 'react';
import { AdmissionApplication } from '../types';

interface AdmissionFormProps {
  onSubmit: (app: Omit<AdmissionApplication, 'id' | 'submittedAt' | 'status'>) => void;
}

const AdmissionForm: React.FC<AdmissionFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    guardianName: '',
    phone: '',
    targetClass: 'Nursery',
    address: '',
    studentPhoto: '',
    birthCertificate: '',
    fatherPhoto: '',
    motherPhoto: ''
  });

  const [previews, setPreviews] = useState({
    studentPhoto: '',
    birthCertificate: '',
    fatherPhoto: '',
    motherPhoto: ''
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('ফাইলের সাইজ ২ মেগাবাইটের বেশি হওয়া যাবে না।');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setFormData(prev => ({ ...prev, [field]: base64 }));
        setPreviews(prev => ({ ...prev, [field]: base64 }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.phone) {
      alert('অনুগ্রহ করে নাম ও মোবাইল নম্বর প্রদান করুন।');
      return;
    }
    onSubmit(formData);
  };

  const classes = [
    'Nursery', 'Play', 'KG', 
    'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
    'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'
  ];

  const FileUploadField = ({ label, id, preview }: { label: string, id: string, preview?: string }) => (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700">{label}</label>
      <div className="flex items-center gap-4">
        <label className="flex-grow cursor-pointer bg-gray-50 border-2 border-dashed border-gray-300 hover:border-emerald-500 rounded-xl p-4 transition text-center">
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            onChange={(e) => handleFileChange(e, id)} 
          />
          <div className="text-emerald-600 font-medium text-sm">📁 ফাইল সিলেক্ট করুন</div>
        </label>
        {preview && (
          <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-100 flex-shrink-0">
            <img src={preview} alt="preview" className="w-full h-full object-cover" />
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
      <div className="bg-emerald-600 px-8 py-6">
        <h2 className="text-2xl font-bold text-white">ভর্তি আবেদনের ফরম</h2>
        <p className="text-emerald-100">আপনার সন্তানের সঠিক তথ্য ও প্রয়োজনীয় কাগজপত্র আপলোড করে ফরমটি পূরণ করুন।</p>
      </div>
      <form onSubmit={handleSubmit} className="p-8 space-y-8">
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-emerald-800 border-b pb-2">প্রাথমিক তথ্য</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">শিক্ষার্থীর নাম (বাংলা/ইংরেজি)</label>
              <input 
                type="text"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.studentName}
                onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                placeholder="নাম লিখুন"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">অভিভাবকের নাম</label>
              <input 
                type="text"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.guardianName}
                onChange={(e) => setFormData({...formData, guardianName: e.target.value})}
                placeholder="পিতার/মাতার নাম"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">মোবাইল নম্বর</label>
              <input 
                type="tel"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="017XXXXXXXX"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ভর্তিচ্ছু শ্রেণী</label>
              <select 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.targetClass}
                onChange={(e) => setFormData({...formData, targetClass: e.target.value})}
              >
                {classes.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-bold text-emerald-800 border-b pb-2">প্রয়োজনীয় কাগজপত্র আপলোড</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FileUploadField 
              label="শিক্ষার্থীর পাসপোর্ট সাইজ ছবি" 
              id="studentPhoto" 
              preview={previews.studentPhoto} 
            />
            <FileUploadField 
              label="জন্মসনদ (স্ক্যান/ছবি)" 
              id="birthCertificate" 
              preview={previews.birthCertificate} 
            />
            <FileUploadField 
              label="পিতার ছবি" 
              id="fatherPhoto" 
              preview={previews.fatherPhoto} 
            />
            <FileUploadField 
              label="মাতার ছবি" 
              id="motherPhoto" 
              preview={previews.motherPhoto} 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">বর্তমান ঠিকানা</label>
          <textarea 
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            placeholder="গ্রাম/মহল্লা, ডাকঘর, থানা, জেলা"
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition shadow-lg flex items-center justify-center gap-2"
        >
          <span>🚀 আবেদন জমা দিন</span>
        </button>
      </form>
    </div>
  );
};

export default AdmissionForm;
