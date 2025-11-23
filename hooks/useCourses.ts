import { useEffect, useState } from 'react';
import { generateCourseCode } from '../utils/generateID';

export interface Course {
  id: string;
  code: string;
  name: string;
  startDate?: string;
  endDate?: string;
  content?: string;
}

const MOCK_COURSES: Course[] = [
  {
    id: '1',
    code: 'CRS-2025-0001',
    name: 'Nghiệp vụ lễ tân',
    startDate: '2025-02-01',
    endDate: '2025-03-01',
    content: 'Khóa học nghiệp vụ lễ tân cơ bản',
  },
];

export const useCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setCourses(MOCK_COURSES);
      setLoading(false);
    }, 300);
  }, []);

  const addCourse = (payload: Omit<Course, 'id' | 'code'>) => {
    const newCourse: Course = {
      id: crypto.randomUUID(),
      code: generateCourseCode(),
      ...payload,
    };
    setCourses((prev) => [...prev, newCourse]);
  };

  const updateCourse = (id: string, patch: Partial<Course>) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  };

  const deleteCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  return {
    courses,
    loading,
    addCourse,
    updateCourse,
    deleteCourse,
  };
};