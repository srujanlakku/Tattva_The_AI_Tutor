import { z } from 'zod';
export const chatMessageSchema = z.object({ message: z.string().min(1).max(2000), history: z.array(z.object({ role: z.string(), parts: z.array(z.object({ text: z.string() })) })).default([]) });
export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6), role: z.enum(['student', 'teacher', 'parent']) });
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
