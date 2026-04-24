'use client';
import { useState, useEffect } from 'react';
import { weeklyProgressData, mockSubjects, mockStudent } from '@/lib/mockData';

export function useProgress() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({
    overallProgress: mockStudent.overallProgress,
    weeklyData: weeklyProgressData,
    subjectProgress: mockSubjects,
    streak: mockStudent.streak,
    studyTime: mockStudent.studyTimeToday,
    assignmentsDone: 14,
    assignmentsTotal: 18,
    examReadiness: mockStudent.examReadiness,
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/progress');
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch {
        // fallback to mock data already set above
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  return { ...data, isLoading };
}
