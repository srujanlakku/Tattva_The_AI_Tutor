'use client';
import { motion } from 'framer-motion';
import { formatTime } from '@/lib/utils';
import type { ChatMessage } from '@/lib/types';

interface Props { message: ChatMessage; }

export default function ChatBubble({ message }: Props) {
  const isUser = message.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-end gap-2 mb-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-[#EDE9FE] flex items-center justify-center text-sm flex-shrink-0">🤖</div>
      )}
      <div className={`max-w-[75%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? 'bg-[#7C3AED] text-white rounded-br-sm'
            : 'bg-white border border-gray-100 shadow-sm text-[#1E293B] rounded-bl-sm'
        }`}>
          {message.content}
        </div>
        <span className="text-[10px] text-[#64748B] px-1">{formatTime(new Date(message.timestamp))}</span>
      </div>
    </motion.div>
  );
}
