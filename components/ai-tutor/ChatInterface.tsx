'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Trash2, Mic } from 'lucide-react';
import { useAITutor } from '@/hooks/useAITutor';
import { useAppStore } from '@/store/appStore';
import ChatBubble from './ChatBubble';
import TypingIndicator from './TypingIndicator';
import SuggestedQuestions from './SuggestedQuestions';

export default function ChatInterface() {
  const [input, setInput] = useState('');
  const { sendMessage, chatHistory, isChatLoading } = useAITutor();
  const { clearChat, isOfflineMode } = useAppStore();
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chatHistory, isChatLoading]);

  const handleSend = async () => {
    if (!input.trim() || isChatLoading || isOfflineMode) return;
    const msg = input.trim();
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    await sendMessage(msg);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
  };

  return (
    <div className="flex flex-col h-full">
      {isOfflineMode && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-sm text-amber-700 text-center">
          📡 AI Tutor requires internet. Disable Offline Mode to chat with Tattva.
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4 space-y-0">
        {chatHistory.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="text-7xl mb-4">🤖</div>
            <h2 className="text-2xl font-poppins font-bold text-[#1E293B] mb-2">Hi! I am Tattva 👋</h2>
            <p className="text-[#64748B] text-sm max-w-sm mb-6">Your personal AI learning companion. Ask me anything about your studies and I will explain it step by step!</p>
            <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
              {['Help with Math 🧮', 'Explain Science 🔬', 'English Grammar 📖', 'Create Study Plan 📅'].map(q => (
                <button key={q} onClick={() => sendMessage(q)} className="p-3 bg-[#EDE9FE] text-[#7C3AED] rounded-xl text-sm font-medium hover:bg-[#DDD6FE] transition-all text-left">{q}</button>
              ))}
            </div>
          </motion.div>
        )}
        <AnimatePresence>
          {chatHistory.map((msg) => <ChatBubble key={msg.id} message={msg} />)}
        </AnimatePresence>
        {isChatLoading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-gray-100 bg-white p-4">
        {chatHistory.length === 0 && <SuggestedQuestions onSelect={(q) => { setInput(q); textareaRef.current?.focus(); }} />}
        {chatHistory.length > 0 && (
          <div className="mb-2">
            <SuggestedQuestions onSelect={(q) => { setInput(q); textareaRef.current?.focus(); }} />
          </div>
        )}
        <div className="flex items-end gap-2 mt-2">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            placeholder={isOfflineMode ? 'Connect to internet to chat with Tattva...' : 'Ask Tattva anything...'}
            disabled={isOfflineMode}
            rows={1}
            className="flex-1 resize-none rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent disabled:bg-gray-50 disabled:text-gray-400 max-h-[120px] overflow-y-auto"
          />
          <button onClick={handleSend} disabled={!input.trim() || isChatLoading || isOfflineMode}
            className="w-11 h-11 bg-[#7C3AED] text-white rounded-full flex items-center justify-center hover:bg-[#6D28D9] transition-all disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
