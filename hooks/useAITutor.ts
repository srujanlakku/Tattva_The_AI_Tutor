'use client';
import { useCallback } from 'react';
import { useAppStore } from '@/store/appStore';
import { generateId } from '@/lib/utils';
import type { ChatMessage } from '@/lib/types';
export function useAITutor() {
  const { chatHistory, addChatMessage, setChatLoading, isChatLoading } = useAppStore();
  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isChatLoading) return;
    const userMsg: ChatMessage = { id: generateId(), role: 'user', content: content.trim(), timestamp: new Date() };
    addChatMessage(userMsg);
    setChatLoading(true);
    try {
      const history = chatHistory.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.content }] }));
      const res = await fetch('/api/ai-tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: content.trim(), history }) });
      const data = await res.json();
      addChatMessage({ id: generateId(), role: 'assistant', content: data.response || 'Sorry, try again.', timestamp: new Date() });
    } catch {
      addChatMessage({ id: generateId(), role: 'assistant', content: 'Connection issue. Please try again. 😊', timestamp: new Date() });
    } finally { setChatLoading(false); }
  }, [chatHistory, addChatMessage, setChatLoading, isChatLoading]);
  return { sendMessage, chatHistory, isChatLoading };
}
