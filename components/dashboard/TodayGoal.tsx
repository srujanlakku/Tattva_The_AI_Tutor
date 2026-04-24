'use client';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle } from 'lucide-react';
import CircularProgress from '../shared/CircularProgress';
import { mockStudent } from '@/lib/mockData';

export default function TodayGoal() {
  const { todayGoals } = mockStudent;
  const percentage = Math.round((todayGoals.completed / todayGoals.total) * 100);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 h-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-poppins font-semibold text-[#1E293B] text-lg">Today&apos;s Goal</h3>
          <p className="text-sm text-[#64748B] mt-0.5">
            {todayGoals.completed} / {todayGoals.total} Completed
          </p>
        </div>
        <CircularProgress percentage={percentage} size={64} strokeWidth={6} color="#7C3AED" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex-1 space-y-3 mt-2"
      >
        {todayGoals.items.map((item) => (
          <motion.div key={item.id} variants={itemVariants} className="flex items-start gap-3">
            {item.completed ? (
              <CheckCircle2 className="text-[#10B981] w-5 h-5 flex-shrink-0 mt-0.5" />
            ) : (
              <Circle className="text-gray-300 w-5 h-5 flex-shrink-0 mt-0.5" />
            )}
            <span
              className={`text-sm ${
                item.completed ? 'text-[#64748B] line-through decoration-gray-300' : 'text-[#1E293B] font-medium'
              }`}
            >
              {item.label}
            </span>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="italic text-xs text-[#64748B] text-center">
          &quot;Small steps every day lead to big results.&quot;
        </p>
      </div>
    </div>
  );
}
