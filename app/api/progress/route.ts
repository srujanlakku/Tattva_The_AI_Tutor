import { NextResponse } from 'next/server';
import { weeklyProgressData, mockSubjects, mockStudent } from '@/lib/mockData';
export async function GET() {
  return NextResponse.json({ overallProgress: mockStudent.overallProgress, weeklyData: weeklyProgressData, subjectProgress: mockSubjects.map(s => ({ name: s.name, progress: s.progress, color: s.color, topic: s.topic })), streak: mockStudent.streak, studyTime: mockStudent.studyTimeToday, assignmentsDone: 14, assignmentsTotal: 18, examReadiness: mockStudent.examReadiness });
}
