'use client';
import { motion } from 'framer-motion';
import { mockStudent, mockSubjects } from '@/lib/mockData';
import CircularProgress from '@/components/shared/CircularProgress';
import { Mail, BookOpen, Award, Settings, LogOut, School } from 'lucide-react';
import { signOut } from 'next-auth/react';

export default function ProfilePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 space-y-6"
    >
      <h1 className="text-2xl font-poppins font-bold text-[#1E293B]">My Profile</h1>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-[#EDE9FE] flex items-center justify-center text-5xl mb-4 ring-4 ring-[#7C3AED] ring-offset-2">
            👧
          </div>
          <h2 className="text-xl font-poppins font-bold text-[#1E293B]">
            {mockStudent.name}
          </h2>
          <p className="text-sm text-[#64748B] mt-1">{mockStudent.grade}</p>
          <div className="flex items-center gap-1 text-xs text-[#64748B] mt-1">
            <School size={12} />
            <span>{mockStudent.school}</span>
          </div>
          <div className="flex gap-6 mt-5">
            <div className="text-center">
              <p className="text-xl font-poppins font-bold text-[#7C3AED]">
                {mockStudent.streak}
              </p>
              <p className="text-xs text-[#64748B]">Day Streak</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div className="text-center">
              <p className="text-xl font-poppins font-bold text-[#10B981]">
                {mockStudent.overallProgress}%
              </p>
              <p className="text-xs text-[#64748B]">Overall</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div className="text-center">
              <p className="text-xl font-poppins font-bold text-[#F59E0B]">14</p>
              <p className="text-xs text-[#64748B]">Assignments</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-poppins font-semibold text-[#1E293B] mb-4">Subject Progress</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {mockSubjects.map((s) => (
            <div key={s.id} className="flex flex-col items-center p-3 bg-gray-50 rounded-xl">
              <CircularProgress
                percentage={s.progress}
                size={70}
                strokeWidth={6}
                color={s.color}
                bgColor={s.bgColor}
              />
              <p className="text-xs font-medium text-[#1E293B] mt-2 text-center">{s.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-poppins font-semibold text-[#1E293B] mb-4">
          Achievements 🏆
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: '🔥', label: '7-Day Streak', unlocked: true },
            { icon: '📚', label: 'Bookworm', unlocked: true },
            { icon: '🎯', label: 'Perfect Score', unlocked: true },
            { icon: '⚡', label: 'Speed Learner', unlocked: false },
            { icon: '🌟', label: 'Star Student', unlocked: false },
            { icon: '🏅', label: 'Top of Class', unlocked: false },
          ].map((a) => (
            <div
              key={a.label}
              className={`flex flex-col items-center p-3 rounded-xl text-center ${
                a.unlocked ? 'bg-[#EDE9FE]' : 'bg-gray-100 opacity-50'
              }`}
            >
              <span className="text-2xl">{a.icon}</span>
              <p className="text-[10px] font-medium text-[#1E293B] mt-1 leading-tight">
                {a.label}
              </p>
              {!a.unlocked && (
                <p className="text-[9px] text-[#64748B]">Locked</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {[
          { icon: <Mail size={18} />, label: 'Account Settings', desc: 'Manage your email and password' },
          { icon: <BookOpen size={18} />, label: 'Learning Preferences', desc: 'Customize your study schedule' },
          { icon: <Award size={18} />, label: 'Certificate History', desc: 'View and download your achievements' },
          { icon: <Settings size={18} />, label: 'App Settings', desc: 'Notifications, theme, and language' },
        ].map((item, idx) => (
          <button
            key={idx}
            className="w-full flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all text-left"
          >
            <div className="p-2.5 bg-[#EDE9FE] text-[#7C3AED] rounded-xl">
              {item.icon}
            </div>
            <div>
              <p className="font-medium text-[#1E293B] text-sm">{item.label}</p>
              <p className="text-xs text-[#64748B] mt-0.5">{item.desc}</p>
            </div>
          </button>
        ))}

        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="w-full flex items-center gap-4 p-4 bg-red-50 rounded-2xl border border-red-100 hover:bg-red-100 transition-all text-left group"
        >
          <div className="p-2.5 bg-white text-red-500 rounded-xl group-hover:bg-red-500 group-hover:text-white transition-all">
            <LogOut size={18} />
          </div>
          <div>
            <p className="font-medium text-red-600 text-sm">Logout</p>
            <p className="text-xs text-red-400 mt-0.5">Securely sign out of your account</p>
          </div>
        </button>
      </div>
    </motion.div>
  );
}
