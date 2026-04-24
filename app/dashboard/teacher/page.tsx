'use client';
import { motion } from 'framer-motion';
import { Users, BarChart3, ClipboardList, AlertTriangle } from 'lucide-react';
import { mockClassStudents } from '@/lib/mockData';

export default function TeacherPage() {
  const atRisk = mockClassStudents.filter((s) => s.atRisk);
  const classAvg = Math.round(
    mockClassStudents.reduce((a, s) => a + s.overallScore, 0) / mockClassStudents.length
  );

  const stats = [
    {
      label: 'Total Students',
      value: mockClassStudents.length,
      icon: <Users size={20} className="text-[#7C3AED]" />,
      bg: '#EDE9FE',
    },
    {
      label: 'Class Average',
      value: `${classAvg}%`,
      icon: <BarChart3 size={20} className="text-[#10B981]" />,
      bg: '#D1FAE5',
    },
    {
      label: 'Pending Reviews',
      value: 5,
      icon: <ClipboardList size={20} className="text-[#F59E0B]" />,
      bg: '#FEF3C7',
    },
    {
      label: 'At-Risk Students',
      value: atRisk.length,
      icon: <AlertTriangle size={20} className="text-[#EF4444]" />,
      bg: '#FEE2E2',
    },
  ];

  const getCellColor = (score: number) => {
    if (score >= 70) return 'text-green-700 bg-green-50';
    if (score >= 40) return 'text-orange-700 bg-orange-50';
    return 'text-red-700 bg-red-50';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 space-y-6"
    >
      <div>
        <h1 className="text-2xl font-poppins font-bold text-[#1E293B]">
          Teacher Dashboard
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          Mr. Rajesh Kumar — Delhi Public School — Class 8A
        </p>
      </div>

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
          </motion.div>
        ))}
      </div>

      {atRisk.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={18} className="text-red-500" />
            <h2 className="font-poppins font-semibold text-red-700">
              At-Risk Students Detected
            </h2>
          </div>
          <div className="space-y-2">
            {atRisk.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between bg-white rounded-xl p-3 border border-red-100"
              >
                <div>
                  <p className="font-medium text-sm text-[#1E293B]">{s.name}</p>
                  <p className="text-xs text-red-600">
                    Overall: {s.overallScore}% — Engagement: {s.engagement}
                  </p>
                </div>
                <button className="text-xs bg-red-500 text-white px-3 py-1.5 rounded-xl hover:bg-red-600 transition-all font-medium">
                  Take Action
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-poppins font-semibold text-[#1E293B]">
            Student Performance Overview
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {[
                  'Student',
                  'Overall',
                  'Math',
                  'Science',
                  'English',
                  'History',
                  'Geography',
                  'Engagement',
                  'Streak',
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-semibold text-[#64748B] whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockClassStudents.map((s) => (
                <tr
                  key={s.id}
                  className={`hover:bg-gray-50 transition-all ${s.atRisk ? 'bg-red-50/30' : ''}`}
                >
                  <td className="px-4 py-3 font-medium text-[#1E293B] whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {s.atRisk && (
                        <AlertTriangle size={12} className="text-red-500" />
                      )}
                      {s.name}
                    </div>
                  </td>
                  {[s.overallScore, s.math, s.science, s.english, s.history, s.geography].map(
                    (score, idx) => (
                      <td key={idx} className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getCellColor(score)}`}
                        >
                          {score}%
                        </span>
                      </td>
                    )
                  )}
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        s.engagement === 'High'
                          ? 'bg-green-100 text-green-700'
                          : s.engagement === 'Medium'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {s.engagement}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#64748B] text-xs">
                    {s.streak} days 🔥
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-poppins font-semibold text-[#1E293B] mb-4">
          Pending Assignment Reviews
        </h2>
        <div className="space-y-3">
          {[
            { title: 'Cell Structure Diagram', subject: 'Science', student: 'Ananya Sharma', submitted: 'May 18, 2024', color: '#7C3AED' },
            { title: 'Flowchart — Algorithm Design', subject: 'Computer Science', student: 'Rahul Verma', submitted: 'May 17, 2024', color: '#8B5CF6' },
            { title: 'Map Work — Indian Rivers', subject: 'Geography', student: 'Meera Nair', submitted: 'May 16, 2024', color: '#3B82F6' },
          ].map((a, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                  style={{ backgroundColor: a.color + '20', color: a.color }}
                >
                  📝
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1E293B]">{a.title}</p>
                  <p className="text-xs text-[#64748B]">
                    {a.student} • {a.subject} • Submitted {a.submitted}
                  </p>
                </div>
              </div>
              <button className="text-xs bg-[#7C3AED] text-white px-3 py-1.5 rounded-xl hover:bg-[#6D28D9] transition-all font-medium">
                Review
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
