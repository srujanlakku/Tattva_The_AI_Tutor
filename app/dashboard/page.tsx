'use client';
import { motion } from 'framer-motion';
import HeroBanner from '@/components/dashboard/HeroBanner';
import TodayGoal from '@/components/dashboard/TodayGoal';
import ContinueLearning from '@/components/dashboard/ContinueLearning';
import ProgressOverview from '@/components/dashboard/ProgressOverview';
import AIRecommendation from '@/components/dashboard/AIRecommendation';
import UpcomingEvents from '@/components/dashboard/UpcomingEvents';

export default function DashboardHome() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      className="p-6 grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6 min-h-full">

      <div className="space-y-6 min-w-0">
        <HeroBanner />
        <div>
          <h2 className="text-lg font-poppins font-semibold text-[#1E293B] mb-4">Continue Learning</h2>
          <ContinueLearning />
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-poppins font-semibold text-[#1E293B]">Your Progress Overview</h2>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]">
              <option>This Week</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>
          <ProgressOverview />
        </div>
      </div>

      <div className="space-y-4 xl:sticky xl:top-0 xl:h-fit">
        <TodayGoal />
        <AIRecommendation />
        <UpcomingEvents />
      </div>
    </motion.div>
  );
}
