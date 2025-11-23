import { useMemo } from 'react';
import { useStudents } from './useStudents';
import { useCourses } from './useCourses';
import { useCertificates } from './useCertificates';
import { calculatePassRate } from '../utils/helpers';
import { getYear } from '../utils/dateUtils';
import { CERTIFICATE_RESULT } from '../utils/constants';

export const useStatistics = () => {
  const { students } = useStudents();
  const { courses } = useCourses();
  const { certificates } = useCertificates();

  const totalStudents = students.length;
  const totalCourses = courses.length;

  const passRate = useMemo(() => {
    if (!certificates.length) return 0;
    return calculatePassRate(certificates.map((c) => c.result as any));
  }, [certificates]);

  const studentByHometown = useMemo(() => {
    const map = new Map<string, number>();
    students.forEach((s) => {
      if (!s.hometown) return;
      map.set(s.hometown, (map.get(s.hometown) ?? 0) + 1);
    });
    return Array.from(map.entries()).map(([name, value]) => ({
      name,
      value,
    }));
  }, [students]);

  const studentByProvince = useMemo(() => {
    const map = new Map<string, number>();
    students.forEach((s) => {
      if (!s.province) return;
      map.set(s.province, (map.get(s.province) ?? 0) + 1);
    });
    return Array.from(map.entries()).map(([name, value]) => ({
      name,
      value,
    }));
  }, [students]);

  const courseYearlyStats = useMemo(() => {
    const map = new Map<number, { courses: number; students: number }>();
    courses.forEach((c) => {
      if (!c.startDate) return;
      const year = getYear(c.startDate);
      const current = map.get(year) ?? { courses: 0, students: 0 };
      current.courses += 1;
      map.set(year, current);
    });
    // giả sử mỗi course = 10 học viên demo
    map.forEach((v) => {
      v.students = v.courses * 10;
    });
    return Array.from(map.entries()).map(([year, stats]) => ({
      year,
      ...stats,
      pass: Math.round(stats.students * 0.8),
      fail: Math.round(stats.students * 0.2),
    }));
  }, [courses]);

  return {
    totalStudents,
    totalCourses,
    passRate,
    studentByHometown,
    studentByProvince,
    courseYearlyStats,
    certificates,
  };
};
