
import React from 'react';
import { NoticeItem } from '../types';

interface NoticeBoardProps {
  notices: NoticeItem[];
}

const NoticeBoard: React.FC<NoticeBoardProps> = ({ notices }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden h-full">
      <div className="bg-emerald-700 p-4 flex items-center gap-2">
        <span className="text-xl">📢</span>
        <h3 className="text-lg font-bold text-white">নোটিশ বোর্ড</h3>
      </div>
      <div className="p-4">
        <div className="space-y-4">
          {notices.length === 0 ? (
            <p className="text-gray-400 text-center italic text-sm py-10">কোনো নোটিশ নেই</p>
          ) : (
            notices.map((notice) => (
              <div key={notice.id} className="group cursor-pointer border-b border-gray-100 pb-3 last:border-0">
                <span className="text-xs text-emerald-600 font-bold block mb-1">{notice.date}</span>
                <p className="text-sm text-gray-800 group-hover:text-emerald-700 transition font-medium">
                  {notice.title}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NoticeBoard;
