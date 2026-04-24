import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';
import type { GeminiHistoryItem } from './types';

const apiKey = process.env.GEMINI_API_KEY;

const tattvaSystemPrompt = `You are Tattva, a warm and intelligent AI learning companion for Indian school students grades 6-10, created by TATTVA AI platform.

PERSONALITY: Friendly, patient, encouraging. Use phrases like "Great question!", "You're doing amazing!". Use Indian life examples (cricket, festivals, Bollywood, street food).

TEACHING: Step-by-step numbered explanations. Reference CBSE/NCERT chapters. Ask follow-up questions. Show all math working. Use mnemonics.

CAPABILITIES: Explain CBSE Class 6-10 topics. Solve problems. Create practice questions. Build study schedules. Exam preparation.

RULES: Never give wrong info — say you are unsure if unsure. Always encourage. End with encouragement OR a follow-up question. You are a friend who wants every Indian student to succeed! 🎓`;

function getMockResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('algebra') || lower.includes('math') || lower.includes('equation')) {
    return `Great question about Mathematics! 🧮\n\n**What is Algebra?**\nAlgebra uses letters (variables) instead of unknown numbers.\n\n**Example: Solve x + 5 = 10**\n1. Subtract 5 from both sides: x + 5 - 5 = 10 - 5\n2. Therefore: x = 5 ✅\n\n**Memory trick:** Think of equations as a weighing scale ⚖️ — keep both sides balanced!\n\nThis is from your Class 8 NCERT Mathematics, Chapter 2.\n\nCan you try this: 2x + 3 = 11? What is x? 😊`;
  }
  if (lower.includes('photosynthesis') || lower.includes('cell') || lower.includes('science')) {
    return `Excellent Science question! 🔬\n\n**Photosynthesis — The Plant Kitchen:**\n\nIngredients: Sunlight ☀️ + Water 💧 + Carbon Dioxide (CO₂)\nMade in: Chloroplasts\nProduct: Glucose + Oxygen\n\n**Formula:** 6CO₂ + 6H₂O + Sunlight → C₆H₁₂O₆ + 6O₂\n\n**Memory trick:** "Plants TAKE CO₂ and GIVE O₂" — plants and humans are best friends! 🌱\n\nFrom Class 7 NCERT Science, Chapter 1.\n\nWhy do you think plants look green? Do you know? 🌿`;
  }
  return `Hi! I am Tattva, your AI learning companion! 👋\n\nI am here to help you with:\n📚 Any CBSE subject (Math, Science, English, History, Geography)\n✏️ Solving problems step-by-step\n📅 Creating study plans\n🎯 Exam preparation\n\nFor full AI responses, add your Gemini API key in .env.local\n\nWhat subject would you like to explore today? 🎓`;
}

export async function chatWithTattva(message: string, history: GeminiHistoryItem[]): Promise<string> {
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return getMockResponse(message);
  }
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: tattvaSystemPrompt,
      safetySettings: [
        { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
        { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
        { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
        { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
      ],
    });
    const chat = model.startChat({ history });
    const result = await chat.sendMessage(message);
    return result.response.text();
  } catch (error) {
    console.error('Gemini API error:', error);
    return getMockResponse(message);
  }
}
