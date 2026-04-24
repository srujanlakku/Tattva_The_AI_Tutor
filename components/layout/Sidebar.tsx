'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  Bot,
  BookOpen,
  ClipboardList,
  Target,
  NotebookPen,
  BarChart3,
  Lightbulb,
  FileText,
  MoreHorizontal,
  GraduationCap
} from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import StreakWidget from '../dashboard/StreakWidget';

export default function Sidebar() {
  const pathname = usePathname();
  
  const navItems = [
    { label: 'Home', href: '/dashboard', icon: Home },
    { label: 'AI Tutor', href: '/dashboard/ai-tutor', icon: Bot },
    { label: 'My Learning', href: '/dashboard/my-learning', icon: BookOpen },
    { label: 'Assignments', href: '/dashboard/assignments', icon: ClipboardList },
    { label: 'Practice', href: '/dashboard/practice', icon: Target },
    { label: 'Notes', href: '/dashboard/notes', icon: NotebookPen },
    { label: 'Progress', href: '/dashboard/progress', icon: BarChart3 },
    { label: 'Skills', href: '/dashboard/skills', icon: Lightbulb },
    { label: 'Tests', href: '/dashboard/tests', icon: FileText },
    { label: 'More', href: '#', icon: MoreHorizontal },
  ];

  return (
    <aside className="w-[220px] h-screen flex flex-col bg-white border-r border-gray-100 p-4 gap-1 sticky top-0 hidden lg:flex">
      <div className="mb-6 pb-4 border-b border-gray-100 flex items-center gap-2">
        <div className="bg-[#7C3AED] rounded-xl p-1.5 flex items-center justify-center">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <div className="flex flex-col">
          <span className="font-poppins font-bold text-[#1E293B] leading-tight">TATTVA AI</span>
          <span className="text-[10px] text-[#64748B] leading-tight">Your AI Learning Companion</span>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto space-y-1 scrollbar-hide">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                isActive 
                  ? 'bg-[#EDE9FE] text-[#7C3AED] font-semibold' 
                  : 'text-[#64748B] hover:bg-gray-50 hover:text-[#1E293B]'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[#7C3AED]' : 'text-[#64748B]'}`} />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      
      <StreakWidget />
    </aside>
  );
}
