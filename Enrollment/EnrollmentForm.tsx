import React, { useState } from 'react';
import { Button } from '../UI/Button';
import { Input } from '../UI/Input';
import { Dropdown } from '../UI/Dropdown';
import type { Enrollment } from '../../hooks/useEnrollments';
import { useStudents } from '../../hooks/useStudents';
import { useCourses } from '../../hooks/useCourses';

interface EnrollmentFormProps {
  enrollment?: Enrollment;
  onSave: (data: Omit<Enrollment, 'id'>) => void;
  onCancel: () => void;
}

export const EnrollmentForm: React.FC<EnrollmentFormProps> = ({
  enrollment,
  onSave,
  onCancel,
}) => {
  const { students } = useStudents();
  const { courses } = useCourses();

  const [formData, setFormData] = useState<Omit<Enrollment, 'id'>>(
    enrollment || {
      studentId: '',
      courseId: '',
      enrollmentDate: new Date().toISOString().split('T')[0],
      status: 'active',
    }
  );

  const handleStudentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({ ...formData, studentId: e.currentTarget.value });
  };

  const handleCourseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({ ...formData, courseId: e.currentTarget.value });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({ ...formData, status: e.currentTarget.value as Enrollment['status'] });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: name === 'grade' ? parseFloat(value) : value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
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
    <form onSubmit={handleSubmit}>
      <Dropdown
        label="Sinh viên"
        value={formData.studentId}
        onChange={handleStudentChange}
        options={studentOptions}
        required
      />

      <Dropdown
        label="Khóa học"
        value={formData.courseId}
        onChange={handleCourseChange}
        options={courseOptions}
        required
      />

      <Input
        label="Ngày đăng ký"
        name="enrollmentDate"
        type="date"
        value={formData.enrollmentDate}
        onChange={handleInputChange}
        required
      />

      <Dropdown
        label="Trạng thái"
        value={formData.status}
        onChange={handleStatusChange}
        options={statusOptions}
      />

      <Input
        label="Điểm"
        name="grade"
        type="number"
        value={formData.grade?.toString() || ''}
        onChange={handleInputChange}
        placeholder="Nhập điểm (0-10)"
      />

      <div className="d-flex gap-2 justify-content-end mt-4">
        <Button variant="secondary" onClick={onCancel}>
          Hủy
        </Button>
        <Button variant="primary" type="submit">
          Lưu
        </Button>
      </div>
    </form>
  );
};
