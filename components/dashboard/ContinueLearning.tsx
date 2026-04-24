'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ProgressBar from '../shared/ProgressBar';
import { mockSubjects } from '@/lib/mockData';

export default function ContinueLearning() {
  const subjects = mockSubjects.slice(0, 4);

  return (
    <div className="w-full">
      <h3 className="font-poppins font-semibold text-lg text-[#1E293B] mb-4">Continue Learning</h3>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {subjects.map((subject) => (
          <Link href={`/dashboard/subject/${subject.id}`} key={subject.id} className="block">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              className="bg-white rounded-2xl shadow-sm p-4 hover:shadow-md transition-all border border-gray-50 h-full flex flex-col"
            >
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg mb-3"
                style={{ backgroundColor: subject.bgColor, color: subject.color }}
              >
                {subject.icon}
              </div>
              
              <h4 className="font-semibold text-sm text-[#1E293B] line-clamp-1" title={subject.name}>
                {subject.name}
              </h4>
              <p className="text-xs text-[#64748B] line-clamp-1 mt-0.5" title={subject.topic}>
                {subject.topic}
              </p>
              
              <div className="mt-auto pt-4">
                <ProgressBar 
                  progress={subject.progress} 
                  color={subject.color} 
                  height="h-1.5" 
                />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs font-medium" style={{ color: subject.color }}>
                    {subject.progress}%
                  </span>
                  <span className="text-xs text-[#7C3AED] font-medium hover:underline">
                    Continue
                  </span>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
