
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import AdmissionForm from './components/AdmissionForm';
import AdminPanel from './components/AdminPanel';
import AIAssistant from './components/AIAssistant';
import NoticeBoard from './components/NoticeBoard';
import Gallery from './components/Gallery';
import TeachersList from './components/TeachersList';
import Footer from './components/Footer';
import { ViewMode, AdmissionApplication, HomeContent } from './types';

const defaultHomeContent: HomeContent = {
  hero: {
    title: "আইডিয়াল পাবলিক স্কুল এন্ড কলেজ, যশোর",
    subtitle: "শিক্ষা হোক উন্নত ভবিষ্যতের প্রথম পদক্ষেপ। নার্সারি থেকে দশম শ্রেণী পর্যন্ত মানসম্মত শিক্ষা, সুশৃঙ্খল পরিবেশ ও আধুনিক শেখার সুযোগ।",
    bgImage: "https://images.unsplash.com/photo-1523050335392-93851179ae2c?auto=format&fit=crop&q=80&w=1920"
  },
  features: [
    { title: "অভিজ্ঞ শিক্ষকমণ্ডলী", desc: "প্রশিক্ষিত ও নিবেদিতপ্রাণ শিক্ষকমণ্ডলী যারা প্রতিটি শিক্ষার্থীর মেধা বিকাশে যত্নশীল। বিস্তারিত দেখতে ক্লিক করুন।", icon: "👨‍🏫", viewLink: ViewMode.TEACHERS },
    { title: "সুশৃঙ্খল পাঠদান", desc: "পড়াশোনার পাশাপাশি নিয়মানুবর্তিতা ও নৈতিক শিক্ষার ওপর বিশেষ গুরুত্ব প্রদান।", icon: "📜" },
    { title: "আধুনিক শ্রেণিকক্ষ", desc: "মাল্টিমিডিয়া প্রজেক্টর ও আধুনিক শিক্ষাদান উপকরণের সমন্বয়ে পাঠদান।", icon: "💻" }
  ],
  notices: [
    { id: '1', date: '১০ জানুয়ারি, ২০২৬', title: 'নতুন শিক্ষাবর্ষের ভর্তি পরীক্ষা সংক্রান্ত বিজ্ঞপ্তি' },
    { id: '2', date: '০৫ জানুয়ারি, ২০২৬', title: '২০২৫ সালের বার্ষিক পরীক্ষার ফলাফল প্রকাশ' }
  ],
  gallery: [
    { url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800', title: 'আধুনিক শ্রেণিকক্ষ' },
    { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800', title: 'বিজ্ঞান ল্যাব' }
  ],
  teachers: [
    { id: '1', name: 'মোঃ আব্দুর রহিম', designation: 'অধ্যক্ষ', photo: 'https://i.pravatar.cc/150?u=rahim', details: 'এম.এ (ইংরেজি), বি.এড। শিক্ষা ক্ষেত্রে ২০ বছরের অভিজ্ঞতা।' }
  ],
  aiAssistant: {
    welcomeMessage: "আসসালামু আলাইকুম! আইডিয়াল পাবলিক স্কুল এন্ড কলেজে আপনাকে স্বাগতম। ভর্তি বা স্কুল সম্পর্কে কিছু জানতে চান?",
    systemInstruction: "You are an AI assistant for Ideal Public School and College, Jessore. Admissions open for 2026 session from Nursery to Class 10. Features: Experienced teachers, disciplined environment, multimedia classrooms. Address: Jessore. Contact: +880 1711-988399. Answer gracefully in Bengali."
  },
  contact: {
    phone: "+880 1711-988399",
    address: "আইডিয়াল পাবলিক স্কুল এন্ড কলেজ, যশোর",
    email: "info@idealpublicschool-jessore.edu"
  }
};

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>(ViewMode.HOME);
  const [applications, setApplications] = useState<AdmissionApplication[]>([]);
  const [homeContent, setHomeContent] = useState<HomeContent>(defaultHomeContent);

  useEffect(() => {
    const savedApps = localStorage.getItem('school_applications');
    if (savedApps) setApplications(JSON.parse(savedApps));

    const savedContent = localStorage.getItem('school_home_content');
    if (savedContent) setHomeContent(JSON.parse(savedContent));
  }, []);

  const handleApply = (newApp: Omit<AdmissionApplication, 'id' | 'submittedAt' | 'status'>) => {
    const application: AdmissionApplication = {
      ...newApp,
      id: Math.random().toString(36).substr(2, 9),
      submittedAt: new Date().toLocaleString('bn-BD'),
      status: 'pending'
    };
    const updated = [...applications, application];
    setApplications(updated);
    localStorage.setItem('school_applications', JSON.stringify(updated));
    alert('আবেদনটি সফলভাবে জমা দেওয়া হয়েছে!');
    setView(ViewMode.HOME);
  };

  const updateApplicationStatus = (id: string, status: AdmissionApplication['status']) => {
    const updated = applications.map(app => app.id === id ? { ...app, status } : app);
    setApplications(updated);
    localStorage.setItem('school_applications', JSON.stringify(updated));
  };

  const updateHomeContent = (newContent: HomeContent) => {
    setHomeContent(newContent);
    localStorage.setItem('school_home_content', JSON.stringify(newContent));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar setView={setView} currentView={view} />
      
      <main className="flex-grow">
        {view === ViewMode.HOME && (
          <>
            <Hero content={homeContent.hero} onApplyClick={() => setView(ViewMode.APPLY)} contact={homeContent.contact} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                   <Features features={homeContent.features} onFeatureClick={(v) => v && setView(v)} />
                </div>
                <div className="lg:col-span-1 pt-20">
                  <NoticeBoard notices={homeContent.notices} />
                </div>
              </div>
            </div>
            <Gallery items={homeContent.gallery} />
            <div className="bg-emerald-50 py-16 px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold text-emerald-900 mb-6">ভর্তি সংক্রান্ত যেকোনো তথ্যের জন্য</h2>
                <div className="flex flex-wrap justify-center gap-4">
                  <a href={`tel:${homeContent.contact.phone.replace(/[^0-9]/g, '')}`} className="bg-emerald-600 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition shadow-lg">
                    📞 কল করুন: {homeContent.contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </>
        )}

        {view === ViewMode.TEACHERS && (
          <div className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4">
               <button onClick={() => setView(ViewMode.HOME)} className="mb-8 text-emerald-600 hover:text-emerald-800 font-bold flex items-center gap-2">
                ← ফিরে যান
              </button>
              <h2 className="text-3xl font-bold text-emerald-800 text-center mb-12">আমাদের অভিজ্ঞ শিক্ষকমণ্ডলী ও কর্মচারী</h2>
              <TeachersList teachers={homeContent.teachers} />
            </div>
          </div>
        )}

        {view === ViewMode.APPLY && (
          <div className="max-w-3xl mx-auto py-12 px-4">
            <button onClick={() => setView(ViewMode.HOME)} className="mb-6 text-emerald-600 hover:text-emerald-800 font-medium flex items-center gap-2">
              ← ফিরে যান
            </button>
            <AdmissionForm onSubmit={handleApply} />
          </div>
        )}

        {view === ViewMode.ADMIN && (
          <AdminPanel 
            applications={applications} 
            onUpdateStatus={updateApplicationStatus}
            onClose={() => setView(ViewMode.HOME)}
            homeContent={homeContent}
            onUpdateHomeContent={updateHomeContent}
          />
        )}
      </main>

      <AIAssistant config={homeContent.aiAssistant} />
      <Footer contact={homeContent.contact} />
    </div>
  );
};

export default App;
