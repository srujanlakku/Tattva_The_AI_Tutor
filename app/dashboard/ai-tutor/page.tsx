'use client';
import { ArrowLeft, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useAppStore } from '@/store/appStore';
import ChatInterface from '@/components/ai-tutor/ChatInterface';
import { motion } from 'framer-motion';

export default function AITutorPage() {
  const { clearChat, isChatLoading } = useAppStore();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-6 py-4 bg-white border-b border-gray-100 sticky top-0 z-10">
        <Link href="/dashboard" className="p-2 rounded-xl hover:bg-gray-100 transition-all">
          <ArrowLeft size={20} className="text-[#64748B]" />
        </Link>
        <div className="flex items-center gap-2 flex-1">
          <div className="text-2xl">🤖</div>
          <div>
            <h1 className="font-poppins font-bold text-[#1E293B] text-sm">Tattva AI Tutor</h1>
            <div className="flex items-center gap-1">
              <motion.div animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              <span className="text-xs text-green-600">Online & Ready</span>
            </div>
          </div>
        </div>
        <button onClick={clearChat} className="p-2 rounded-xl hover:bg-red-50 text-[#64748B] hover:text-red-500 transition-all" title="Clear chat">
          <Trash2 size={18} />
        </button>
      </div>
      <div className="flex-1 overflow-hidden">
        <ChatInterface />
      </div>
    </motion.div>
  );
}
