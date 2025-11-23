import { useState, useEffect } from 'react';

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrollmentDate: string;
  status: 'active' | 'completed' | 'failed' | 'dropped';
  grade?: number;
}

const MOCK_ENROLLMENTS: Enrollment[] = [
  {
    id: '1',
    studentId: 'SV001',
    courseId: '1',
    enrollmentDate: '2025-01-15',
    status: 'active',
  },
];

export const useEnrollments = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setEnrollments(MOCK_ENROLLMENTS);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const addEnrollment = (payload: Omit<Enrollment, 'id'>) => {
    const newEnrollment: Enrollment = {
      id: crypto.randomUUID(),
      ...payload,
    };
    setEnrollments((prev) => [...prev, newEnrollment]);
  };

  const updateEnrollment = (id: string, patch: Partial<Enrollment>) => {
    setEnrollments((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...patch } : e))
    );
  };

  const deleteEnrollment = (id: string) => {
    setEnrollments((prev) => prev.filter((e) => e.id !== id));
  };

  const getByStudent = (studentId: string) => {
    return enrollments.filter((e) => e.studentId === studentId);
  };

  const getByCourse = (courseId: string) => {
    return enrollments.filter((e) => e.courseId === courseId);
  };

  return {
    enrollments,
    addEnrollment,
    updateEnrollment,
    deleteEnrollment,
    getByStudent,
    getByCourse,
  };
};
