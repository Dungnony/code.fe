import React, { useState } from 'react';
import { useStudents } from '../../hooks/useStudents';
import { useCourses } from '../../hooks/useCourses';
import { Dropdown } from '../UI/Dropdown';

interface EnrollmentFilterProps {
  onFilter: (filters: Record<string, unknown>) => void;
}

export const EnrollmentFilter: React.FC<EnrollmentFilterProps> = ({ onFilter }) => {
  const { students } = useStudents();
  const { courses } = useCourses();
  const [filters, setFilters] = useState({
    studentId: '',
    courseId: '',
    status: '',
  });

  const handleStudentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newFilters = { ...filters, studentId: e.currentTarget.value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleCourseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newFilters = { ...filters, courseId: e.currentTarget.value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newFilters = { ...filters, status: e.currentTarget.value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const studentOptions = students.map((s) => ({
    value: s.id,
    label: s.fullName,
  }));

  const courseOptions = courses.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  const statusOptions = [
    { value: 'active', label: 'Đang học' },
    { value: 'completed', label: 'Hoàn thành' },
    { value: 'failed', label: 'Không đạt' },
    { value: 'dropped', label: 'Bỏ học' },
  ];

  return (
    <div className="row g-3 mb-4">
      <div className="col-md-4">
        <Dropdown
          label="Sinh viên"
          value={filters.studentId}
          onChange={handleStudentChange}
          options={studentOptions}
          placeholder="Chọn sinh viên"
        />
      </div>
      <div className="col-md-4">
        <Dropdown
          label="Khóa học"
          value={filters.courseId}
          onChange={handleCourseChange}
          options={courseOptions}
          placeholder="Chọn khóa học"
        />
      </div>
      <div className="col-md-4">
        <Dropdown
          label="Trạng thái"
          value={filters.status}
          onChange={handleStatusChange}
          options={statusOptions}
          placeholder="Chọn trạng thái"
        />
      </div>
    </div>
  );
};
