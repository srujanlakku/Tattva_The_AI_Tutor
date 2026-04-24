'use client';
import { motion } from 'framer-motion';
import { TrendingUp, Flame, CheckSquare, Clock, AlertTriangle } from 'lucide-react';
import { mockSubjects, mockStudent } from '@/lib/mockData';
import WeeklyLineChart from '@/components/progress/WeeklyLineChart';
import SubjectBreakdown from '@/components/progress/SubjectBreakdown';
import ProgressDonut from '@/components/progress/ProgressDonut';
import { getLevelColor } from '@/lib/utils';

export default function ProgressPage() {
  const atRisk = mockSubjects.filter((s) => s.progress < 40);

  const stats = [
    {
      label: 'Overall Score',
      value: `${mockStudent.overallProgress}%`,
      icon: <TrendingUp size={20} className="text-[#7C3AED]" />,
      bg: '#EDE9FE',
      trend: '+5% this week',
    },
    {
      label: 'Current Streak',
      value: `${mockStudent.streak} Days 🔥`,
      icon: <Flame size={20} className="text-orange-500" />,
      bg: '#FEF3C7',
      trend: 'Personal best!',
    },
    {
      label: 'Assignments Done',
      value: '14/18',
      icon: <CheckSquare size={20} className="text-[#10B981]" />,
      bg: '#D1FAE5',
      trend: '4 remaining',
    },
    {
      label: 'Study Time Today',
      value: `${mockStudent.studyTimeToday} hrs`,
      icon: <Clock size={20} className="text-[#3B82F6]" />,
      bg: '#DBEAFE',
      trend: 'Above average!',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 space-y-6"
    >
      <h1 className="text-2xl font-poppins font-bold text-[#1E293B]">Progress Analytics</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl shadow-sm p-4 hover:shadow-md transition-all"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              style={{ backgroundColor: s.bg }}
            >
              {s.icon}
            </div>
            <p className="text-2xl font-poppins font-bold text-[#1E293B]">{s.value}</p>
            <p className="text-xs text-[#64748B] mt-0.5">{s.label}</p>
            <p className="text-xs text-[#10B981] font-medium mt-1">{s.trend}</p>
          </motion.div>
        ))}
      </div>

      {atRisk.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3"
        >
          <AlertTriangle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-700 text-sm">Attention Needed</p>
            <p className="text-xs text-red-600 mt-1">
              {atRisk.map((s) => `${s.name} (${s.progress}%)`).join(', ')} — Consider spending
              more time on these subjects. Tattva can help!
            </p>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col items-center justify-center">
          <ProgressDonut
            percentage={mockStudent.overallProgress}
            label="Overall Progress"
            size={160}
          />
          <p className="text-xs text-[#64748B] mt-3 text-center">
            Based on all subjects combined
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="font-poppins font-semibold text-[#1E293B] mb-4">Weekly Performance</h2>
          <WeeklyLineChart />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-poppins font-semibold text-[#1E293B] mb-4">
          Subject-wise Breakdown
        </h2>
        <SubjectBreakdown />
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-poppins font-semibold text-[#1E293B] mb-4">
          Learning Outcome Index
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {mockSubjects.map((s) => {
            const level =
              s.progress >= 70 ? 'Advanced' : s.progress >= 40 ? 'Intermediate' : 'Beginner';
            return (
              <div
                key={s.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0"
                  style={{ backgroundColor: s.bgColor }}
                >
                  {s.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1E293B] truncate">{s.name}</p>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${getLevelColor(level)}`}>
                    {level}
                  </span>
                </div>
                <p className="text-sm font-bold ml-auto flex-shrink-0" style={{ color: s.color }}>
                  {s.progress}%
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-poppins font-semibold text-[#1E293B] mb-4">Exam Readiness Score</h2>
        <div className="flex items-center gap-6 flex-wrap">
          <ProgressDonut
            percentage={mockStudent.examReadiness}
            color="#10B981"
            label="Exam Ready"
            size={140}
          />
          <div className="flex-1 min-w-[200px] space-y-3">
            <p className="text-sm text-[#64748B]">Your exam readiness is calculated based on:</p>
            {[
              { label: 'Practice Questions Attempted', value: '72%' },
              { label: 'Assignments Completed', value: '78%' },
              { label: 'Chapter Coverage', value: '65%' },
              { label: 'Test Performance', value: '80%' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-xs text-[#64748B]">{item.label}</span>
                <span className="text-xs font-semibold text-[#1E293B]">{item.value}</span>
              </div>
            ))}
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs text-[#7C3AED] font-medium">
                💡 Tip: Focus on History to boost your readiness score!
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
