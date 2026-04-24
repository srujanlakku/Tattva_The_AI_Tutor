'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { mockAssignments } from '@/lib/mockData';
import { getStatusColor } from '@/lib/utils';
import type { AssignmentStatus } from '@/lib/types';

type Tab = 'All' | 'pending' | 'submitted' | 'graded';

export default function AssignmentsPage() {
  const [tab, setTab] = useState<Tab>('All');
  const [expanded, setExpanded] = useState<string | null>(null);
  const filtered = tab === 'All' ? mockAssignments : mockAssignments.filter(a => a.status === tab);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6">
      <h1 className="text-2xl font-poppins font-bold text-[#1E293B] mb-6">Assignments</h1>
      <div className="flex gap-2 mb-6">
        {(['All', 'pending', 'submitted', 'graded'] as Tab[]).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${tab === t ? 'bg-[#7C3AED] text-white' : 'bg-white border border-gray-200 text-[#64748B] hover:border-[#7C3AED]'}`}>
            {t} {t !== 'All' && <span className="ml-1 text-xs">({mockAssignments.filter(a => a.status === t).length})</span>}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((a, i) => (
          <motion.div key={a.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
            className={`bg-white rounded-2xl shadow-sm p-4 border-l-4 ${a.isOverdue ? 'border-red-500' : 'border-transparent'} hover:shadow-md transition-all`}>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ backgroundColor: a.subjectColor + '20' }}>
                {a.subjectIcon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-[#1E293B] text-sm">{a.title}</h3>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {a.isOverdue && <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1"><AlertTriangle size={10} />OVERDUE</span>}
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${getStatusColor(a.status)}`}>{a.status}</span>
                  </div>
                </div>
                <p className="text-xs text-[#64748B] mt-0.5">{a.subject}</p>
                <div className="flex items-center gap-1 mt-1 text-xs text-[#64748B]">
                  <Calendar size={12} />
                  <span>Due: {a.dueDate}</span>
                </div>
                {a.status === 'graded' && a.score !== undefined && (
                  <div className="mt-2 p-2 bg-green-50 rounded-lg">
                    <p className="text-xs font-semibold text-green-700">Score: {a.score}/{a.maxScore}</p>
                    {a.feedback && <p className="text-xs text-green-600 mt-0.5">{a.feedback}</p>}
                  </div>
                )}
                {expanded === a.id && <p className="mt-2 text-xs text-[#64748B] bg-gray-50 p-2 rounded-lg">{a.description}</p>}
                <div className="flex gap-2 mt-2">
                  <button onClick={() => setExpanded(expanded === a.id ? null : a.id)} className="text-xs text-[#7C3AED] hover:underline">
                    {expanded === a.id ? 'Hide details' : 'View details'}
                  </button>
                  {a.status === 'pending' && (
                    <button className="text-xs bg-[#7C3AED] text-white px-3 py-1 rounded-full hover:bg-[#6D28D9] transition-all">Submit</button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
