export type UserRole = 'student' | 'teacher' | 'parent';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type AssignmentStatus = 'pending' | 'submitted' | 'graded';
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type EventType = 'quiz' | 'assignment' | 'test';
export type NotificationType = 'info' | 'warning' | 'success' | 'error';
export type MessageRole = 'user' | 'assistant';
export type TestStatus = 'upcoming' | 'completed' | 'missed';
export type EngagementLevel = 'High' | 'Medium' | 'Low';

export interface GoalItem { id: string; label: string; completed: boolean; }
export interface TodayGoals { total: number; completed: number; items: GoalItem[]; }
export interface Student { id: string; name: string; grade: string; school: string; avatar: string; streak: number; overallProgress: number; role: UserRole; todayGoals: TodayGoals; studyTimeToday: number; examReadiness: number; }
export interface Subject { id: string; name: string; topic: string; progress: number; color: string; bgColor: string; icon: string; totalChapters: number; completedChapters: number; difficulty: Difficulty; lastStudied: string; }
export interface Chapter { id: string; subjectId: string; title: string; completed: boolean; duration: string; type: 'video' | 'reading' | 'quiz'; }
export interface ChatMessage { id: string; role: MessageRole; content: string; timestamp: Date; }
export interface GeminiHistoryItem { role: string; parts: Array<{ text: string }>; }
export interface Assignment { id: string; title: string; subject: string; subjectColor: string; subjectIcon: string; dueDate: string; status: AssignmentStatus; score?: number; maxScore?: number; feedback?: string; isOverdue: boolean; description: string; }
export interface ProgressDataPoint { day: string; score: number; studyTime?: number; }
export interface UpcomingEvent { id: string; title: string; date: string; type: EventType; color: string; bgColor: string; }
export interface Skill { id: string; name: string; description: string; progress: number; level: SkillLevel; icon: string; color: string; bgColor: string; activities: string[]; careerPaths: string[]; }
export interface Notification { id: string; title: string; message: string; type: NotificationType; read: boolean; timestamp: Date; }
export interface PracticeQuestion { id: string; subject: string; question: string; options: string[]; correctAnswer: number; explanation: string; difficulty: Difficulty; }
export interface Note { id: string; title: string; subject: string; subjectColor: string; content: string; createdAt: string; updatedAt: string; tags: string[]; }
export interface Test { id: string; title: string; subject: string; subjectColor: string; date: string; duration: string; totalQuestions: number; status: TestStatus; score?: number; maxScore?: number; }
export interface MockStudent { id: string; name: string; overallScore: number; math: number; science: number; english: number; history: number; geography: number; engagement: EngagementLevel; streak: number; atRisk: boolean; }
