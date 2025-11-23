import React, { useState } from 'react';
import { Button } from '../UI/Button';
import { Input } from '../UI/Input';
import type { Course } from '../../hooks/useCourses';

interface CourseFormProps {
  course?: Course;
  onSave: (data: Omit<Course, 'id' | 'code'>) => void;
  onCancel: () => void;
}

export const CourseForm: React.FC<CourseFormProps> = ({ course, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Course, 'id' | 'code'>>(
    course || {
      name: '',
      startDate: '',
      endDate: '',
      content: '',
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Tên khóa học"
        name="name"
        value={formData.name || ''}
        onChange={handleChange}
        required
      />

      <Input
        label="Ngày bắt đầu"
        name="startDate"
        type="date"
        value={formData.startDate || ''}
        onChange={handleChange}
      />

      <Input
        label="Ngày kết thúc"
        name="endDate"
        type="date"
        value={formData.endDate || ''}
        onChange={handleChange}
      />

      <div className="mb-3">
        <label className="form-label">Nội dung</label>
        <textarea
          className="form-control"
          name="content"
          value={formData.content || ''}
          onChange={handleChange}
          rows={3}
        />
      </div>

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
