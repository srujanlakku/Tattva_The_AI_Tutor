'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, Eye, Shield } from 'lucide-react';
import { mockStudent, mockSubjects, upcomingEvents, weeklyProgressData } from '@/lib/mockData';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import CircularProgress from '@/components/shared/CircularProgress';

export default function ParentPage() {
  const [controls, setControls] = useState({
    contentFilter: true,
    studyTimeLimit: false,
    weeklyReports: true,
    appUsageReports: false,
  });

  const toggleControl = (key: keyof typeof controls) =>
    setControls((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 space-y-6"
    >
      <div>
        <h1 className="text-2xl font-poppins font-bold text-[#1E293B]">Parent Dashboard</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Mrs. Priya Sharma — Monitoring Ananya Sharma
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex items-center gap-5 flex-wrap">
          <div className="w-16 h-16 rounded-full bg-[#EDE9FE] flex items-center justify-center text-4xl flex-shrink-0">
            👧
          </div>
          <div className="flex-1 min-w-[160px]">
            <h2 className="font-poppins font-bold text-[#1E293B] text-lg">
              {mockStudent.name}
            </h2>
            <p className="text-sm text-[#64748B]">
              {mockStudent.grade} — {mockStudent.school}
            </p>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">
                🔥 {mockStudent.streak} Day Streak
              </span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                📚 {mockStudent.studyTimeToday} hrs today
              </span>
            </div>
          </div>
          <CircularProgress
            percentage={mockStudent.overallProgress}
            size={90}
            strokeWidth={8}
            color="#7C3AED"
            label="Overall"
          />
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
        <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-amber-700 text-sm">Action Required</p>
          <p className="text-xs text-amber-600 mt-1">
            Ananya has 1 overdue assignment — Mughal Empire Timeline (due May 10). Please
            encourage her to complete it.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-poppins font-semibold text-[#1E293B] mb-4">
          Weekly Performance Trend
        </h2>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart
            data={weeklyProgressData}
            margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
          >
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 11, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
              tick={{ fontSize: 11, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: '#fff',
                border: '1px solid #E2E8F0',
                borderRadius: 12,
                fontSize: 12,
              }}
              formatter={(v: number) => [`${v}%`, 'Score']}
            />
            <Area
              type="monotone"
              dataKey="score"
              stroke="#7C3AED"
              strokeWidth={2.5}
              fill="url(#colorScore)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <Eye size={18} className="text-[#7C3AED]" />
            <h2 className="font-poppins font-semibold text-[#1E293B]">Subject Performance</h2>
          </div>
          <div className="space-y-3">
            {mockSubjects.map((s) => (
              <div key={s.id} className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                  style={{ backgroundColor: s.bgColor }}
                >
                  {s.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-[#1E293B]">{s.name}</span>
                    <span className="text-xs font-bold" style={{ color: s.color }}>
                      {s.progress}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: s.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${s.progress}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} className="text-[#10B981]" />
            <h2 className="font-poppins font-semibold text-[#1E293B]">Interest Detection</h2>
          </div>
          <div className="bg-gradient-to-r from-[#EDE9FE] to-[#DBEAFE] rounded-xl p-4 mb-4">
            <p className="text-sm text-[#1E293B] font-medium">🤖 Tattva Analysis:</p>
            <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
              Based on Ananya&apos;s study patterns, she shows strong interest in:
            </p>
            <div className="flex gap-2 mt-3 flex-wrap">
              {['English 📖 — High Engagement', 'Mathematics 🧮 — Consistent Growth'].map(
                (item) => (
                  <span
                    key={item}
                    className="text-xs bg-white px-2 py-1 rounded-full font-medium text-[#7C3AED] shadow-sm"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
            <p className="text-xs text-[#64748B] mt-3">
              💡 Encourage her in Science — she is showing improvement!
            </p>
          </div>
          <div className="space-y-2">
            {upcomingEvents.map((e) => (
              <div key={e.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl">
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center text-xs"
                  style={{ backgroundColor: e.bgColor }}
                >
                  📅
                </div>
                <div>
                  <p className="text-xs font-medium text-[#1E293B]">{e.title}</p>
                  <p className="text-[10px] text-[#64748B]">{e.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={18} className="text-[#7C3AED]" />
          <h2 className="font-poppins font-semibold text-[#1E293B]">Parental Controls</h2>
        </div>
        <div className="space-y-3">
          {[
            { key: 'contentFilter', label: 'Content Filters', desc: 'Block non-educational content during study hours' },
            { key: 'studyTimeLimit', label: 'Study Time Limit', desc: 'Set maximum daily screen time (4 hours)' },
            { key: 'weeklyReports', label: 'Weekly Report Emails', desc: 'Receive weekly progress reports via email' },
            { key: 'appUsageReports', label: 'App Usage Reports', desc: 'Detailed breakdown of time spent per subject' },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all"
            >
              <div>
                <p className="text-sm font-medium text-[#1E293B]">{item.label}</p>
                <p className="text-xs text-[#64748B] mt-0.5">{item.desc}</p>
              </div>
              <button
                onClick={() => toggleControl(item.key as keyof typeof controls)}
                className={`relative w-11 h-6 rounded-full transition-all duration-300 flex-shrink-0 ${
                  controls[item.key as keyof typeof controls]
                    ? 'bg-[#7C3AED]'
                    : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${
                    controls[item.key as keyof typeof controls] ? 'left-5' : 'left-0.5'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
