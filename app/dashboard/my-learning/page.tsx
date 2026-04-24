'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { mockSubjects } from '@/lib/mockData';
import SubjectCard from '@/components/learning/SubjectCard';
import TopicList from '@/components/learning/TopicList';
import type { Subject } from '@/lib/types';

type Filter = 'All' | 'In Progress' | 'Completed' | 'Not Started';

export default function MyLearningPage() {
  const [filter, setFilter] = useState<Filter>('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Subject | null>(null);

  const filtered = mockSubjects.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.topic.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || (filter === 'Completed' && s.progress === 100) || (filter === 'Not Started' && s.progress === 0) || (filter === 'In Progress' && s.progress > 0 && s.progress < 100);
    return matchSearch && matchFilter;
  });

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-poppins font-bold text-[#1E293B]">My Learning</h1>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search subjects..." className="pl-9 pr-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] w-56" />
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        {(['All', 'In Progress', 'Completed', 'Not Started'] as Filter[]).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === f ? 'bg-[#7C3AED] text-white' : 'bg-white border border-gray-200 text-[#64748B] hover:border-[#7C3AED] hover:text-[#7C3AED]'}`}>
            {f}
          </button>
        ))}
      </div>

      {selected ? (
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setSelected(null)} className="p-2 rounded-xl hover:bg-gray-100 transition-all">
              <Search size={18} className="text-[#64748B] rotate-180" />
            </button>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold" style={{ backgroundColor: selected.bgColor, color: selected.color }}>{selected.icon}</div>
            <div><h2 className="font-poppins font-bold text-[#1E293B]">{selected.name}</h2><p className="text-sm text-[#64748B]">{selected.topic}</p></div>
          </div>
          <TopicList subject={selected} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <SubjectCard subject={s} onClick={() => setSelected(s)} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
