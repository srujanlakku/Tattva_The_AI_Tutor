import { Student, Subject, ProgressDataPoint, UpcomingEvent, Assignment, Skill, Notification, PracticeQuestion, Note, Test, MockStudent } from '@/lib/types';

export const mockStudent: Student = {
  id: 'student_001', name: 'Ananya Sharma', grade: '8th Grade', school: 'Delhi Public School',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya&backgroundColor=b6e3f4',
  streak: 7, overallProgress: 72, role: 'student', studyTimeToday: 4.2, examReadiness: 68,
  todayGoals: { total: 3, completed: 2, items: [
    { id: 'g1', label: 'Complete Math Practice', completed: true },
    { id: 'g2', label: 'Learn Algebra Basics', completed: true },
    { id: 'g3', label: 'Attempt 10 Questions', completed: false },
  ]},
};

export const mockSubjects: Subject[] = [
  { id: 'math', name: 'Mathematics', topic: 'Algebra Basics', progress: 65, color: '#10B981', bgColor: '#D1FAE5', icon: 'x²', totalChapters: 12, completedChapters: 8, difficulty: 'Medium', lastStudied: '2 hours ago' },
  { id: 'science', name: 'Science', topic: 'Cells and Life', progress: 40, color: '#7C3AED', bgColor: '#EDE9FE', icon: '🧪', totalChapters: 10, completedChapters: 4, difficulty: 'Hard', lastStudied: '1 day ago' },
  { id: 'english', name: 'English', topic: 'Grammar Rules', progress: 80, color: '#F59E0B', bgColor: '#FEF3C7', icon: '📖', totalChapters: 8, completedChapters: 6, difficulty: 'Easy', lastStudied: '3 hours ago' },
  { id: 'history', name: 'History', topic: 'The Mughal Empire', progress: 30, color: '#EF4444', bgColor: '#FEE2E2', icon: '🏰', totalChapters: 9, completedChapters: 3, difficulty: 'Medium', lastStudied: '3 days ago' },
  { id: 'geography', name: 'Geography', topic: 'Indian Rivers', progress: 55, color: '#3B82F6', bgColor: '#DBEAFE', icon: '🌍', totalChapters: 7, completedChapters: 4, difficulty: 'Easy', lastStudied: '1 day ago' },
  { id: 'computer', name: 'Computer Science', topic: 'Algorithms', progress: 70, color: '#8B5CF6', bgColor: '#EDE9FE', icon: '💻', totalChapters: 6, completedChapters: 4, difficulty: 'Hard', lastStudied: '5 hours ago' },
];

export const weeklyProgressData: ProgressDataPoint[] = [
  { day: 'May 12', score: 25, studyTime: 1.5 },
  { day: 'May 13', score: 40, studyTime: 2.5 },
  { day: 'May 14', score: 45, studyTime: 3.0 },
  { day: 'May 15', score: 60, studyTime: 3.5 },
  { day: 'May 17', score: 72, studyTime: 4.0 },
  { day: 'Today', score: 90, studyTime: 4.2 },
];

export const upcomingEvents: UpcomingEvent[] = [
  { id: 'e1', title: 'Math Quiz', date: 'Tomorrow, 10:00 AM', type: 'quiz', color: '#10B981', bgColor: '#D1FAE5' },
  { id: 'e2', title: 'Science Assignment', date: 'May 20, 2024', type: 'assignment', color: '#3B82F6', bgColor: '#DBEAFE' },
  { id: 'e3', title: 'English Test', date: 'May 22, 2024', type: 'test', color: '#F59E0B', bgColor: '#FEF3C7' },
];

export const mockAssignments: Assignment[] = [
  { id: 'a1', title: 'Algebra Worksheet - Chapter 3', subject: 'Mathematics', subjectColor: '#10B981', subjectIcon: 'x²', dueDate: 'Tomorrow, 11:59 PM', status: 'pending', isOverdue: false, description: 'Complete exercises 1-20 on linear equations.' },
  { id: 'a2', title: 'Cell Structure Diagram', subject: 'Science', subjectColor: '#7C3AED', subjectIcon: '🧪', dueDate: 'May 19, 2024', status: 'submitted', isOverdue: false, description: 'Draw and label all parts of plant and animal cells.' },
  { id: 'a3', title: 'Essay: My Favourite Season', subject: 'English', subjectColor: '#F59E0B', subjectIcon: '📖', dueDate: 'May 15, 2024', status: 'graded', score: 88, maxScore: 100, feedback: 'Excellent descriptive writing! Work on paragraph transitions.', isOverdue: false, description: 'Write a 300-word essay describing your favourite season.' },
  { id: 'a4', title: 'Mughal Empire Timeline', subject: 'History', subjectColor: '#EF4444', subjectIcon: '🏰', dueDate: 'May 10, 2024', status: 'pending', isOverdue: true, description: 'Create a detailed timeline of major Mughal Empire events.' },
  { id: 'a5', title: 'Map Work - Indian Rivers', subject: 'Geography', subjectColor: '#3B82F6', subjectIcon: '🌍', dueDate: 'May 25, 2024', status: 'pending', isOverdue: false, description: 'Mark 10 major rivers of India on the outline map.' },
  { id: 'a6', title: 'Flowchart - Algorithm Design', subject: 'Computer Science', subjectColor: '#8B5CF6', subjectIcon: '💻', dueDate: 'May 18, 2024', status: 'submitted', isOverdue: false, description: 'Design a flowchart for a sorting algorithm.' },
];

export const mockSkills: Skill[] = [
  { id: 's1', name: 'Critical Thinking', description: 'Analyze and evaluate problems logically', progress: 65, level: 'Intermediate', icon: '🧠', color: '#7C3AED', bgColor: '#EDE9FE', activities: ['Logic Puzzles', 'Debate Practice', 'Case Analysis'], careerPaths: ['Research', 'Law', 'Medicine'] },
  { id: 's2', name: 'Communication', description: 'Express ideas clearly in writing and speech', progress: 78, level: 'Advanced', icon: '🗣️', color: '#3B82F6', bgColor: '#DBEAFE', activities: ['Public Speaking', 'Essay Writing', 'Group Discussion'], careerPaths: ['Journalism', 'Teaching', 'Marketing'] },
  { id: 's3', name: 'Problem Solving', description: 'Break complex problems into manageable steps', progress: 50, level: 'Intermediate', icon: '🎯', color: '#10B981', bgColor: '#D1FAE5', activities: ['Math Challenges', 'Coding Basics', 'Science Experiments'], careerPaths: ['Engineering', 'Data Science', 'Finance'] },
  { id: 's4', name: 'Creativity', description: 'Think innovatively and express original ideas', progress: 85, level: 'Advanced', icon: '🎨', color: '#F59E0B', bgColor: '#FEF3C7', activities: ['Art Projects', 'Story Writing', 'Innovation Lab'], careerPaths: ['Design', 'Architecture', 'Content Creation'] },
  { id: 's5', name: 'Digital Literacy', description: 'Navigate technology safely and effectively', progress: 40, level: 'Beginner', icon: '💻', color: '#EF4444', bgColor: '#FEE2E2', activities: ['Typing', 'Internet Safety', 'Basic Coding'], careerPaths: ['Technology', 'Software', 'Digital Marketing'] },
  { id: 's6', name: 'Leadership', description: 'Inspire and guide others toward shared goals', progress: 60, level: 'Intermediate', icon: '👑', color: '#8B5CF6', bgColor: '#EDE9FE', activities: ['Team Projects', 'Presentations', 'Peer Mentoring'], careerPaths: ['Management', 'Entrepreneurship', 'Politics'] },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', title: 'Assignment Due Tomorrow!', message: 'Algebra Worksheet is due tomorrow at 11:59 PM.', type: 'warning', read: false, timestamp: new Date() },
  { id: 'n2', title: 'Great Job! 🎉', message: 'You scored 88% on your English Essay!', type: 'success', read: false, timestamp: new Date() },
  { id: 'n3', title: 'New Lesson Unlocked', message: 'Chapter 5: The Mughal Empire is now available.', type: 'info', read: false, timestamp: new Date() },
  { id: 'n4', title: '7-Day Streak! 🔥', message: 'Amazing! You have studied 7 days in a row!', type: 'success', read: true, timestamp: new Date() },
];

export const mockPracticeQuestions: PracticeQuestion[] = [
  { id: 'q1', subject: 'Mathematics', question: 'If 2x + 5 = 13, what is the value of x?', options: ['2', '3', '4', '5'], correctAnswer: 2, explanation: 'Subtract 5 from both sides: 2x = 8. Divide by 2: x = 4.', difficulty: 'Easy' },
  { id: 'q2', subject: 'Mathematics', question: 'What is the area of a rectangle with length 8cm and breadth 5cm?', options: ['13 sq cm', '26 sq cm', '40 sq cm', '45 sq cm'], correctAnswer: 2, explanation: 'Area = Length x Breadth = 8 x 5 = 40 sq cm.', difficulty: 'Easy' },
  { id: 'q3', subject: 'Mathematics', question: 'Simplify: 3(x + 4) - 2(x - 1)', options: ['x + 14', 'x + 10', '5x + 14', 'x + 4'], correctAnswer: 0, explanation: '3x + 12 - 2x + 2 = x + 14.', difficulty: 'Medium' },
  { id: 'q4', subject: 'Science', question: 'Which organelle is called the powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Chloroplast'], correctAnswer: 2, explanation: 'Mitochondria produce ATP energy for the cell — hence powerhouse.', difficulty: 'Easy' },
  { id: 'q5', subject: 'Science', question: 'Photosynthesis takes place in which organelle?', options: ['Mitochondria', 'Chloroplast', 'Ribosome', 'Vacuole'], correctAnswer: 1, explanation: 'Chloroplasts contain chlorophyll which absorbs sunlight to make food.', difficulty: 'Easy' },
  { id: 'q6', subject: 'English', question: 'Identify the correct sentence:', options: ['She dont know.', 'She doesnt know.', 'She didnt knew.', 'She not know.'], correctAnswer: 1, explanation: 'Use does not (doesnt) with third person singular in present tense.', difficulty: 'Easy' },
  { id: 'q7', subject: 'History', question: 'Who founded the Mughal Empire in India?', options: ['Akbar', 'Babur', 'Humayun', 'Shah Jahan'], correctAnswer: 1, explanation: 'Babur founded the Mughal Empire in 1526 after the First Battle of Panipat.', difficulty: 'Easy' },
  { id: 'q8', subject: 'Geography', question: 'Which is the longest river in India?', options: ['Yamuna', 'Brahmaputra', 'Ganga', 'Godavari'], correctAnswer: 2, explanation: 'The Ganga (Ganges) is the longest river in India at approximately 2525 km.', difficulty: 'Easy' },
];

export const mockNotes: Note[] = [
  { id: 'note1', title: 'Algebra - Key Formulas', subject: 'Mathematics', subjectColor: '#10B981', content: 'Quadratic formula: x = (-b ± sqrt(b^2-4ac)) / 2a\nLinear: y = mx + c', createdAt: 'May 14, 2024', updatedAt: 'May 14, 2024', tags: ['algebra', 'formulas', 'exam-prep'] },
  { id: 'note2', title: 'Cell Biology Summary', subject: 'Science', subjectColor: '#7C3AED', content: 'Plant cell: cell wall + chloroplast. Animal cell: centrosome. Both: nucleus, mitochondria.', createdAt: 'May 13, 2024', updatedAt: 'May 15, 2024', tags: ['cells', 'biology', 'important'] },
  { id: 'note3', title: 'Grammar Rules - Tenses', subject: 'English', subjectColor: '#F59E0B', content: 'Simple Present: Subject + V1\nPast Perfect: Subject + had + V3\nFuture: Subject + will + V1', createdAt: 'May 12, 2024', updatedAt: 'May 12, 2024', tags: ['grammar', 'tenses'] },
  { id: 'note4', title: 'Mughal Empire - Key Rulers', subject: 'History', subjectColor: '#EF4444', content: 'Babur 1526 > Humayun > Akbar 1556 > Jahangir > Shah Jahan > Aurangzeb', createdAt: 'May 11, 2024', updatedAt: 'May 11, 2024', tags: ['mughal', 'rulers', 'dates'] },
  { id: 'note5', title: 'Rivers of India', subject: 'Geography', subjectColor: '#3B82F6', content: 'Himalayan: Ganga, Yamuna, Brahmaputra (perennial). Peninsular: Godavari, Krishna (seasonal)', createdAt: 'May 10, 2024', updatedAt: 'May 10, 2024', tags: ['rivers', 'map-work'] },
];

export const mockTests: Test[] = [
  { id: 't1', title: 'Unit Test - Algebra', subject: 'Mathematics', subjectColor: '#10B981', date: 'Tomorrow, 10:00 AM', duration: '45 mins', totalQuestions: 30, status: 'upcoming' },
  { id: 't2', title: 'Chapter Test - Cells', subject: 'Science', subjectColor: '#7C3AED', date: 'May 22, 2024', duration: '60 mins', totalQuestions: 40, status: 'upcoming' },
  { id: 't3', title: 'Grammar Assessment', subject: 'English', subjectColor: '#F59E0B', date: 'May 15, 2024', duration: '30 mins', totalQuestions: 25, status: 'completed', score: 88, maxScore: 100 },
  { id: 't4', title: 'Mughal Empire Quiz', subject: 'History', subjectColor: '#EF4444', date: 'May 10, 2024', duration: '20 mins', totalQuestions: 15, status: 'completed', score: 72, maxScore: 100 },
];

export const mockClassStudents: MockStudent[] = [
  { id: 'ms1', name: 'Ananya Sharma', overallScore: 72, math: 65, science: 40, english: 80, history: 30, geography: 55, engagement: 'High', streak: 7, atRisk: false },
  { id: 'ms2', name: 'Rahul Verma', overallScore: 55, math: 70, science: 60, english: 45, history: 40, geography: 60, engagement: 'Medium', streak: 3, atRisk: false },
  { id: 'ms3', name: 'Priya Singh', overallScore: 88, math: 90, science: 85, english: 92, history: 80, geography: 88, engagement: 'High', streak: 15, atRisk: false },
  { id: 'ms4', name: 'Arjun Patel', overallScore: 35, math: 25, science: 30, english: 40, history: 35, geography: 45, engagement: 'Low', streak: 1, atRisk: true },
  { id: 'ms5', name: 'Meera Nair', overallScore: 68, math: 75, science: 70, english: 65, history: 55, geography: 75, engagement: 'Medium', streak: 5, atRisk: false },
];
