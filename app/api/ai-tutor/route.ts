import { NextRequest, NextResponse } from 'next/server';
import { chatWithTattva } from '@/lib/gemini';
import { chatMessageSchema } from '@/lib/validations';
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = chatMessageSchema.safeParse(body);
    if (!validated.success) return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    const { message, history } = validated.data;
    const response = await chatWithTattva(message, history);
    return NextResponse.json({ response, timestamp: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json({ error: 'Server error', response: 'I am having trouble. Please try again!' }, { status: 500 });
  }
}
export async function GET() {
  return NextResponse.json({ status: 'Tattva AI API running ✅', version: '1.0.0' });
}
