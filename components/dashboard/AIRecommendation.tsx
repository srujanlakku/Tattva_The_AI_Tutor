'use client';
import { Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AIRecommendation() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 h-full flex flex-col">
      <h3 className="font-poppins font-semibold text-[#1E293B] text-lg">AI Recommendation</h3>
      <p className="text-xs text-[#64748B] mb-4">Based on your performance</p>
      
      <div className="bg-amber-50 rounded-xl p-3 w-fit mb-4">
        <Lightbulb className="text-[#F59E0B] w-7 h-7" />
      </div>
      
      <p className="text-sm text-[#64748B] mt-1">Focus more on</p>
      <h4 className="text-xl font-poppins font-bold text-[#1E293B] mb-2">Linear Equations</h4>
      
      <div className="mt-auto pt-4">
        <Link 
          href="/dashboard/practice"
          className="bg-[#7C3AED] text-white rounded-xl py-3 text-sm font-semibold hover:bg-[#6D28D9] transition-all text-center block w-full shadow-sm"
        >
          Start Practice
        </Link>
      </div>
    </div>
  );
}
