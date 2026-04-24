'use client';
import { motion } from 'framer-motion';
import ProgressBar from '@/components/shared/ProgressBar';
import { getDifficultyColor } from '@/lib/utils';
import type { Subject } from '@/lib/types';

interface Props { subject: Subject; onClick?: () => void; }

export default function SubjectCard({ subject, onClick }: Props) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300 }}
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm p-5 cursor-pointer hover:shadow-md transition-all border border-gray-50">
      <div className="flex items-start justify-between mb-3">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold" style={{ backgroundColor: subject.bgColor, color: subject.color }}>
          {subject.icon}
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getDifficultyColor(subject.difficulty)}`}>{subject.difficulty}</span>
      </div>
      <h3 className="font-poppins font-semibold text-[#1E293B] text-sm mt-2">{subject.name}</h3>
      <p className="text-xs text-[#64748B] mt-0.5">{subject.topic}</p>
      <p className="text-xs text-[#64748B] mt-0.5">{subject.completedChapters}/{subject.totalChapters} chapters</p>
      <div className="mt-3">
        <ProgressBar progress={subject.progress} color={subject.color} />
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs font-medium" style={{ color: subject.color }}>{subject.progress}%</span>
        <span className="text-xs text-[#64748B]">{subject.lastStudied}</span>
      </div>
      <button className="mt-3 w-full py-2 rounded-xl border border-[#7C3AED] text-[#7C3AED] text-xs font-semibold hover:bg-[#EDE9FE] transition-all">
        {subject.progress > 0 ? 'Continue' : 'Start'}
      </button>
    </motion.div>
  );
}
