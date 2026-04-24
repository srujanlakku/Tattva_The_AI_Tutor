'use client';
import { useAppStore } from '@/store/appStore';
import { getGreeting } from '@/lib/utils';
import { Bell, WifiOff, Wifi, GraduationCap } from 'lucide-react';
import AvatarChip from '../shared/AvatarChip';
import Link from 'next/link';

export default function TopBar() {
  const { currentUser, isOfflineMode, setOfflineMode, unreadCount, markAllNotificationsRead } = useAppStore();

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="flex items-center gap-2 lg:hidden">
        <div className="bg-[#7C3AED] rounded-xl p-1 flex items-center justify-center">
          <GraduationCap className="text-white w-5 h-5" />
        </div>
        <span className="font-poppins font-bold text-[#1E293B]">TATTVA AI</span>
      </div>
      
      <div className="hidden lg:flex flex-col">
        <h1 className="text-xl font-bold font-poppins text-[#1E293B]">
          {getGreeting(currentUser.name)}
        </h1>
        <p className="text-sm text-[#64748B]">Ready to continue your learning journey?</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setOfflineMode(!isOfflineMode)}
          className={`px-3 py-1.5 rounded-full border text-sm flex items-center gap-2 transition-colors ${
            isOfflineMode
              ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
              : 'bg-white text-[#64748B] border-gray-200 hover:bg-gray-50'
          }`}
        >
          {isOfflineMode ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
          <span className="hidden sm:inline">{isOfflineMode ? 'Offline Mode' : 'Online'}</span>
        </button>

        <button 
          onClick={markAllNotificationsRead}
          className="relative p-2 rounded-full hover:bg-gray-50 transition-colors"
        >
          <Bell className="w-5 h-5 text-[#64748B]" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-bounce">
              {unreadCount}
            </span>
          )}
        </button>

        <Link href="/dashboard/profile" className="ml-2">
          <AvatarChip name={currentUser.name} avatar={currentUser.avatar} size="md" />
        </Link>
      </div>
    </header>
  );
}
