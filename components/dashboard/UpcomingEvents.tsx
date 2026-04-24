'use client';
import { Calendar } from 'lucide-react';
import Link from 'next/link';
import { upcomingEvents } from '@/lib/mockData';

export default function UpcomingEvents() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-poppins font-semibold text-[#1E293B] text-lg">Upcoming</h3>
        <Link href="/dashboard/tests" className="text-sm text-[#7C3AED] hover:underline font-medium">
          View All
        </Link>
      </div>
      
      <div className="space-y-3 mt-1 flex-1">
        {upcomingEvents.map((event, index) => (
          <div key={event.id} className="group">
            <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-all cursor-pointer">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: event.bgColor }}
              >
                <Calendar className="w-5 h-5" style={{ color: event.color }} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-[#1E293B] group-hover:text-[#7C3AED] transition-colors">{event.title}</span>
                <span className="text-xs text-[#64748B] mt-0.5">{event.date}</span>
              </div>
            </div>
            {index < upcomingEvents.length - 1 && (
              <div className="w-full h-px bg-gray-50 my-1 ml-14"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
