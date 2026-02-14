
import React, { useState } from 'react';
import { AdmissionApplication, HomeContent, TeacherItem } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AdminPanelProps {
  applications: AdmissionApplication[];
  onUpdateStatus: (id: string, status: AdmissionApplication['status']) => void;
  onClose: () => void;
  homeContent: HomeContent;
  onUpdateHomeContent: (content: HomeContent) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ applications, onUpdateStatus, onClose, homeContent, onUpdateHomeContent }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [tab, setTab] = useState<'applications' | 'content'>('applications');
  
  const [editableContent, setEditableContent] = useState<HomeContent>(homeContent);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('All');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') setIsAuthenticated(true);
    else alert('ভুল পাসওয়ার্ড!');
  };

  const handleSaveContent = () => {
    onUpdateHomeContent(editableContent);
    alert('হোম পেজের তথ্য সফলভাবে আপডেট করা হয়েছে!');
  };

  const handleFileToBase64 = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('ফাইলটি ২ মেগাবাইটের চেয়ে বড়।');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => callback(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto py-20 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">অ্যাডমিন লগইন</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password"
              className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 bg-gray-50 text-center"
              placeholder="পাসওয়ার্ড দিন"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition">লগইন করুন</button>
          </form>
          <p className="mt-4 text-xs text-gray-400">admin123</p>
        </div>
      </div>
    );
  }

  const filteredApps = applications.filter(app => {
    const matchesSearch = app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          app.phone.includes(searchTerm);
    const matchesFilter = filterClass === 'All' || app.targetClass === filterClass;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">অ্যাডমিন ড্যাশবোর্ড</h1>
          <div className="flex gap-2 mt-4">
            <button 
              onClick={() => setTab('applications')}
              className={`px-4 py-2 rounded-lg font-bold text-sm transition ${tab === 'applications' ? 'bg-emerald-600 text-white shadow-md' : 'bg-white text-gray-600 border'}`}
            >
              ভর্তি আবেদনসমূহ
            </button>
            <button 
              onClick={() => setTab('content')}
              className={`px-4 py-2 rounded-lg font-bold text-sm transition ${tab === 'content' ? 'bg-emerald-600 text-white shadow-md' : 'bg-white text-gray-600 border'}`}
            >
              সাইট কন্টেন্ট ম্যানেজমেন্ট
            </button>
          </div>
        </div>
        <button onClick={onClose} className="bg-white text-gray-600 font-bold border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50">
          বন্ধ করুন
        </button>
      </div>

      {tab === 'applications' ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="bg-white rounded-2xl shadow-sm border p-6">
            <h3 className="text-lg font-bold mb-4">আবেদন পরিসংখ্যান</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <div className="p-4 bg-emerald-50 rounded-xl text-center">
                 <div className="text-2xl font-bold text-emerald-700">{applications.length}</div>
                 <div className="text-xs text-emerald-600 uppercase">মোট আবেদন</div>
               </div>
               <div className="p-4 bg-yellow-50 rounded-xl text-center">
                 <div className="text-2xl font-bold text-yellow-700">{applications.filter(a => a.status === 'pending').length}</div>
                 <div className="text-xs text-yellow-600 uppercase">পেন্ডিং</div>
               </div>
               <div className="p-4 bg-blue-50 rounded-xl text-center">
                 <div className="text-2xl font-bold text-blue-700">{applications.filter(a => a.status === 'accepted').length}</div>
                 <div className="text-xs text-blue-600 uppercase">গৃহীত</div>
               </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
            <div className="p-4 bg-gray-50 flex flex-wrap gap-4">
              <input 
                type="text" 
                placeholder="সার্চ..." 
                className="flex-grow px-4 py-2 border rounded-lg min-w-[200px]"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
              <select 
                className="px-4 py-2 border rounded-lg bg-white"
                value={filterClass}
                onChange={e => setFilterClass(e.target.value)}
              >
                <option value="All">সকল শ্রেণী</option>
                {['Nursery', 'Play', 'KG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="px-6 py-4">শিক্ষার্থী</th>
                    <th className="px-6 py-4">শ্রেণী</th>
                    <th className="px-6 py-4">মোবাইল</th>
                    <th className="px-6 py-4">অবস্থা</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApps.map(app => (
                    <tr key={app.id} className="border-b">
                      <td className="px-6 py-4 font-bold">{app.studentName}</td>
                      <td className="px-6 py-4">{app.targetClass}</td>
                      <td className="px-6 py-4">{app.phone}</td>
                      <td className="px-6 py-4">
                        <select 
                          value={app.status} 
                          onChange={e => onUpdateStatus(app.id, e.target.value as any)}
                          className="border rounded p-1"
                        >
                          <option value="pending">পেন্ডিং</option>
                          <option value="reviewed">রিভিউড</option>
                          <option value="accepted">গৃহীত</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="text-lg font-bold mb-4 border-b pb-2">হিরো ও যোগাযোগ</h3>
              <div className="space-y-4">
                <input 
                  type="text" className="w-full border p-2 rounded-lg" placeholder="শিরোনাম"
                  value={editableContent.hero.title}
                  onChange={e => setEditableContent({...editableContent, hero: {...editableContent.hero, title: e.target.value}})}
                />
                <textarea 
                  className="w-full border p-2 rounded-lg" placeholder="উপ-শিরোনাম" rows={2}
                  value={editableContent.hero.subtitle}
                  onChange={e => setEditableContent({...editableContent, hero: {...editableContent.hero, subtitle: e.target.value}})}
                />
                <input 
                  type="text" className="w-full border p-2 rounded-lg" placeholder="ফোন"
                  value={editableContent.contact.phone}
                  onChange={e => setEditableContent({...editableContent, contact: {...editableContent.contact, phone: e.target.value}})}
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="text-lg font-bold mb-4 border-b pb-2">এআই সহকারী সেটিংস (AI Assistant)</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">স্বাগতম বার্তা (Welcome Message)</label>
                  <input 
                    type="text" className="w-full border p-2 rounded-lg"
                    value={editableContent.aiAssistant.welcomeMessage}
                    onChange={e => setEditableContent({...editableContent, aiAssistant: {...editableContent.aiAssistant, welcomeMessage: e.target.value}})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">সিস্টেম ইন্সট্রাকশন (কিভাবে উত্তর দিবে)</label>
                  <textarea 
                    className="w-full border p-2 rounded-lg text-xs" rows={6}
                    value={editableContent.aiAssistant.systemInstruction}
                    onChange={e => setEditableContent({...editableContent, aiAssistant: {...editableContent.aiAssistant, systemInstruction: e.target.value}})}
                  />
                  <p className="text-[10px] text-gray-400 mt-1">* এখানে এআই এর আচরণ এবং স্কুলের তথ্য বিস্তারিত লিখুন।</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="text-lg font-bold mb-4 border-b pb-2">শিক্ষক ও কর্মচারী</h3>
              <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
                {editableContent.teachers.map((teacher, idx) => (
                  <div key={teacher.id} className="p-4 border rounded-xl bg-gray-50 space-y-3 relative group">
                    <button 
                      onClick={() => {
                        const newTeachers = editableContent.teachers.filter((_, i) => i !== idx);
                        setEditableContent({...editableContent, teachers: newTeachers});
                      }}
                      className="absolute top-2 right-2 text-red-500 hover:scale-110 transition"
                    >✕</button>
                    <div className="flex gap-4">
                       <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0 border">
                         {teacher.photo && <img src={teacher.photo} alt="" className="w-full h-full object-cover" />}
                       </div>
                       <div className="flex-grow space-y-2">
                          <input 
                            type="text" placeholder="নাম" className="w-full border p-1 rounded font-bold text-sm"
                            value={teacher.name}
                            onChange={e => {
                              const newList = [...editableContent.teachers];
                              newList[idx].name = e.target.value;
                              setEditableContent({...editableContent, teachers: newList});
                            }}
                          />
                          <input 
                            type="text" placeholder="পদবী" className="w-full border p-1 rounded text-xs text-emerald-600 font-bold"
                            value={teacher.designation}
                            onChange={e => {
                              const newList = [...editableContent.teachers];
                              newList[idx].designation = e.target.value;
                              setEditableContent({...editableContent, teachers: newList});
                            }}
                          />
                       </div>
                    </div>
                    <label className="block text-[10px] text-emerald-600 font-bold cursor-pointer hover:underline">
                       📷 ছবি পরিবর্তন করুন
                       <input type="file" className="hidden" onChange={e => handleFileToBase64(e, (b64) => {
                         const newList = [...editableContent.teachers];
                         newList[idx].photo = b64;
                         setEditableContent({...editableContent, teachers: newList});
                       })} />
                    </label>
                  </div>
                ))}
                <button 
                  onClick={() => setEditableContent({...editableContent, teachers: [...editableContent.teachers, {id: Date.now().toString(), name: '', designation: '', photo: '', details: ''}]})}
                  className="w-full py-3 border-2 border-dashed rounded-xl text-emerald-600 font-bold hover:bg-emerald-50 transition"
                >+ নতুন শিক্ষক/কর্মচারী যোগ করুন</button>
              </div>
            </div>

            <button 
              onClick={handleSaveContent}
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-xl hover:bg-emerald-700 transition"
            >
              ✅ সকল পরিবর্তন সংরক্ষণ করুন
            </button>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="text-lg font-bold mb-4 border-b pb-2">নোটিশ বোর্ড</h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto">
                {editableContent.notices.map((notice, idx) => (
                  <div key={notice.id} className="flex gap-2 items-start border-b pb-2">
                    <div className="flex-grow space-y-1">
                      <input type="text" className="w-full border p-1 rounded text-xs" value={notice.date} onChange={e => {
                        const newList = [...editableContent.notices];
                        newList[idx].date = e.target.value;
                        setEditableContent({...editableContent, notices: newList});
                      }} />
                      <input type="text" className="w-full border p-1 rounded text-sm font-bold" value={notice.title} onChange={e => {
                        const newList = [...editableContent.notices];
                        newList[idx].title = e.target.value;
                        setEditableContent({...editableContent, notices: newList});
                      }} />
                    </div>
                    <button onClick={() => setEditableContent({...editableContent, notices: editableContent.notices.filter((_, i) => i !== idx)})} className="text-red-500">✕</button>
                  </div>
                ))}
                <button onClick={() => setEditableContent({...editableContent, notices: [...editableContent.notices, {id: Date.now().toString(), date: '', title: ''}]})} className="w-full py-2 border-dashed border-2 rounded">+ নতুন নোটিশ</button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="text-lg font-bold mb-4 border-b pb-2">গ্যালারি</h3>
              <div className="grid grid-cols-2 gap-4">
                {editableContent.gallery.map((item, idx) => (
                  <div key={idx} className="relative group border rounded p-1">
                    <img src={item.url} className="aspect-video object-cover rounded mb-1 w-full" alt="" />
                    <input type="text" className="w-full text-[10px] border p-1 rounded" value={item.title} onChange={e => {
                      const newList = [...editableContent.gallery];
                      newList[idx].title = e.target.value;
                      setEditableContent({...editableContent, gallery: newList});
                    }} />
                    <button onClick={() => setEditableContent({...editableContent, gallery: editableContent.gallery.filter((_, i) => i !== idx)})} className="absolute top-0 right-0 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center">✕</button>
                  </div>
                ))}
                <label className="border-2 border-dashed rounded flex items-center justify-center aspect-video cursor-pointer hover:bg-emerald-50 text-emerald-600">
                  + ছবি <input type="file" className="hidden" onChange={e => handleFileToBase64(e, (b64) => setEditableContent({...editableContent, gallery: [...editableContent.gallery, {url: b64, title: ''}]}))} />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
