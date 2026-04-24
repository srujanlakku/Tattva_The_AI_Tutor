'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, Bot, ScanLine, Target, User } from 'lucide-react';

export default function BottomNav() {
  const pathname = usePathname();
  
  const items = [
    { label: 'Home', href: '/dashboard', icon: Home },
    { label: 'AI Tutor', href: '/dashboard/ai-tutor', icon: Bot },
    { label: 'Scan', href: '/dashboard/scan', icon: ScanLine, isCenter: true },
    { label: 'Practice', href: '/dashboard/practice', icon: Target },
    { label: 'Profile', href: '/dashboard/profile', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 flex items-center justify-around px-4 py-2 lg:hidden pb-safe">
      {items.map((item, index) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;
        
        if (item.isCenter) {
          return (
            <Link key={index} href={item.href} className="relative group">
              <div className="w-14 h-14 bg-[#7C3AED] rounded-full shadow-lg -mt-6 flex items-center justify-center transition-transform active:scale-95 group-hover:bg-[#6D28D9]">
                <Icon className="w-6 h-6 text-white" />
              </div>
            </Link>
          );
        }
        
        return (
          <Link
            key={index}
            href={item.href}
            className={`flex flex-col items-center gap-1 min-w-[64px] ${
              isActive ? 'text-[#7C3AED]' : 'text-[#64748B]'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
