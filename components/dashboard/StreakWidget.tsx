'use client';
import { motion } from 'framer-motion';
import { Flame, TrendingUp } from 'lucide-react';

export default function StreakWidget() {
  return (
    <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-400 mt-auto shadow-sm">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">Current Streak</span>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
        </motion.div>
      </div>
      
      <div className="flex items-end justify-between">
        <div>
          <h4 className="text-3xl font-poppins font-bold text-[#1E293B] leading-none">7 Days</h4>
          <p className="text-xs text-[#64748B] mt-1 font-medium">Keep it up!</p>
        </div>
        
        <div className="flex items-end gap-1 h-8">
          <TrendingUp className="text-[#10B981] w-4 h-4 mb-1 mr-1" />
          {[4, 8, 12, 16, 20, 24, 28].map((height, i) => (
            <div 
              key={i} 
              className="w-1.5 bg-[#F59E0B] rounded-sm opacity-80"
              style={{ height: `${height}px` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
