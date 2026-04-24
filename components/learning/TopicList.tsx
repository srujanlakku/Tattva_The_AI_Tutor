'use client';
import { CheckCircle2, PlayCircle, BookOpen, HelpCircle } from 'lucide-react';
import type { Subject } from '@/lib/types';

interface Props { subject: Subject; }

const chapters = [
  { id: 1, title: 'Introduction & Basics', completed: true, duration: '15 mins', type: 'reading' },
  { id: 2, title: 'Core Concepts', completed: true, duration: '20 mins', type: 'video' },
  { id: 3, title: 'Practice Problems', completed: false, duration: '25 mins', type: 'quiz' },
  { id: 4, title: 'Advanced Topics', completed: false, duration: '30 mins', type: 'reading' },
  { id: 5, title: 'Revision & Summary', completed: false, duration: '10 mins', type: 'video' },
];

export default function TopicList({ subject }: Props) {
  const typeIcon = (type: string) => {
    if (type === 'video') return <PlayCircle size={16} className="text-[#7C3AED]" />;
    if (type === 'quiz') return <HelpCircle size={16} className="text-[#F59E0B]" />;
    return <BookOpen size={16} className="text-[#3B82F6]" />;
  };
  return (
    <div className="space-y-2">
      {chapters.map((ch) => (
        <div key={ch.id} className={`flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all cursor-pointer ${ch.completed ? 'opacity-80' : ''}`}>
          {ch.completed ? <CheckCircle2 size={18} className="text-[#10B981] flex-shrink-0" /> : <div className="w-[18px] h-[18px] rounded-full border-2 border-gray-300 flex-shrink-0" />}
          <div className="flex-1">
            <p className={`text-sm font-medium ${ch.completed ? 'text-[#64748B] line-through' : 'text-[#1E293B]'}`}>{ch.title}</p>
            <p className="text-xs text-[#64748B]">{ch.duration}</p>
          </div>
          {typeIcon(ch.type)}
        </div>
      ))}
    </div>
  );
}
