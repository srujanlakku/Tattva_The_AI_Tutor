'use client';
import { motion } from 'framer-motion';
import { Clock, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import { mockTests } from '@/lib/mockData';

export default function TestsPage() {
  const upcoming = mockTests.filter(t => t.status === 'upcoming');
  const completed = mockTests.filter(t => t.status === 'completed');

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6">
      <h1 className="text-2xl font-poppins font-bold text-[#1E293B] mb-6">Tests & Exams</h1>

      <h2 className="font-poppins font-semibold text-[#1E293B] mb-3">Upcoming Tests</h2>
      <div className="space-y-3 mb-8">
        {upcoming.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
            className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ backgroundColor: t.subjectColor + '20' }}>📋</div>
            <div className="flex-1">
              <h3 className="font-semibold text-[#1E293B] text-sm">{t.title}</h3>
              <p className="text-xs text-[#64748B]">{t.subject}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-xs text-[#64748B]"><Calendar size={11} />{t.date}</span>
                <span className="flex items-center gap-1 text-xs text-[#64748B]"><Clock size={11} />{t.duration}</span>
                <span className="text-xs text-[#64748B]">{t.totalQuestions} questions</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full font-medium">Upcoming</span>
              <button className="text-xs bg-[#7C3AED] text-white px-3 py-1.5 rounded-xl hover:bg-[#6D28D9] transition-all font-medium">Prepare</button>
            </div>
          </motion.div>
        ))}
      </div>

      <h2 className="font-poppins font-semibold text-[#1E293B] mb-3">Past Tests</h2>
      <div className="space-y-3">
        {completed.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
            className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ backgroundColor: t.subjectColor + '20' }}>✅</div>
            <div className="flex-1">
              <h3 className="font-semibold text-[#1E293B] text-sm">{t.title}</h3>
              <p className="text-xs text-[#64748B]">{t.subject} • {t.date}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-poppins font-bold" style={{ color: (t.score || 0) >= 70 ? '#10B981' : '#F59E0B' }}>{t.score}%</p>
              <p className="text-xs text-[#64748B]">Score</p>
              <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">Completed</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
