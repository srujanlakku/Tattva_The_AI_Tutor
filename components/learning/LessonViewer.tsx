'use client';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, PlayCircle, BookOpen, CheckCircle2 } from 'lucide-react';
import type { Subject } from '@/lib/types';

interface Props {
  subject: Subject;
  onClose: () => void;
}

export default function LessonViewer({ subject, onClose }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-sm p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-gray-100 transition-all"
        >
          <ArrowLeft size={18} className="text-[#64748B]" />
        </button>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg"
          style={{ backgroundColor: subject.bgColor, color: subject.color }}
        >
          {subject.icon}
        </div>
        <div>
          <h2 className="font-poppins font-bold text-[#1E293B]">{subject.name}</h2>
          <p className="text-sm text-[#64748B]">{subject.topic}</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#EDE9FE] to-[#DBEAFE] rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <PlayCircle size={20} className="text-[#7C3AED]" />
          <span className="font-semibold text-[#1E293B] text-sm">Now Learning</span>
        </div>
        <h3 className="font-poppins font-bold text-xl text-[#1E293B] mb-1">
          {subject.topic}
        </h3>
        <p className="text-sm text-[#64748B]">
          Chapter {subject.completedChapters + 1} of {subject.totalChapters}
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-5 space-y-4 mb-6">
        {[
          {
            icon: <CheckCircle2 size={16} className="text-[#10B981] mt-0.5 flex-shrink-0" />,
            title: 'Introduction',
            desc: `This chapter covers the fundamental concepts of ${subject.topic}. Understanding these basics will help you tackle more advanced problems in your CBSE exam.`,
          },
          {
            icon: <BookOpen size={16} className="text-[#7C3AED] mt-0.5 flex-shrink-0" />,
            title: 'Key Concepts',
            desc: 'You will explore the core principles, practice with real-world examples, and apply your knowledge through exercises aligned with your NCERT textbook.',
          },
          {
            icon: <CheckCircle2 size={16} className="text-[#10B981] mt-0.5 flex-shrink-0" />,
            title: 'Learning Outcome',
            desc: `By the end of this lesson, you will confidently solve problems related to ${subject.topic} and be ready for your next assessment.`,
          },
        ].map((item) => (
          <div key={item.title} className="flex items-start gap-3">
            {item.icon}
            <p className="text-sm text-[#1E293B]">
              <strong>{item.title}:</strong> {item.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <button className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-[#64748B] hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
          <ArrowLeft size={16} />
          Previous
        </button>
        <button
          className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all flex items-center justify-center gap-2 hover:opacity-90"
          style={{ backgroundColor: subject.color }}
        >
          Next Lesson
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
}
