'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function HeroBanner() {
  return (
    <div className="gradient-hero rounded-2xl overflow-hidden p-6 shadow-md relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div className="flex-1">
          <p className="text-sm text-white/70 font-medium">Meet your AI Tutor</p>
          <h2 className="text-4xl font-poppins font-bold text-white mt-1">Tattva</h2>
          <p className="text-base text-white/90 mt-2 max-w-xs leading-relaxed">
            I&apos;m here to help you learn, practice, and grow every day!
          </p>
          <Link
            href="/dashboard/ai-tutor"
            className="bg-white text-[#7C3AED] rounded-full px-6 py-2.5 mt-5 font-semibold text-sm hover:shadow-lg transition-all inline-flex items-center gap-2 group"
          >
            Chat with Tattva
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="flex-shrink-0 flex justify-center md:justify-end">
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="w-32 h-32 md:w-40 md:h-40 flex items-center justify-center filter drop-shadow-xl select-none"
          >
            <div className="text-8xl select-none brightness-150 grayscale contrast-200 hue-rotate-180 drop-shadow-2xl">
              🤖
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative background circles */}
      <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-48 h-48 bg-[#6366F1]/40 rounded-full blur-2xl pointer-events-none"></div>
    </div>
  );
}
