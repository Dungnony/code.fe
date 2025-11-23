import React, { useState } from 'react';
import { useCourses, type Course } from '../../hooks/useCourses';
import { Modal } from '../UI/Modal';
import { Button } from '../UI/Button';
import { Input } from '../UI/Input';
import { Pagination } from '../UI/Pagination';
import { CourseForm } from './CourseForm';

export const CourseList: React.FC = () => {
  const { courses, addCourse, updateCourse, deleteCourse } = useCourses();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const pageSize = 10;
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleAdd = () => {
    setSelectedCourse(null);
    setIsModalOpen(true);
  };

  const handleEdit = (course: Course) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  const handleSave = (data: Partial<Course>) => {
    if (selectedCourse) {
      updateCourse(selectedCourse.id, data);
    } else {
      addCourse(data as Omit<Course, 'id' | 'code'>);
    }
    setIsModalOpen(false);
  };

  const totalPages = Math.ceil(filteredCourses.length / pageSize);

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-6">
          <Input
            placeholder="Tìm kiếm khóa học..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <div className="col-md-6 text-end">
          <Button variant="primary" onClick={handleAdd}>
            <i className="bi bi-plus-lg me-2" />
            Thêm khóa học
          </Button>
        </div>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Mã khóa</th>
                <th>Tên khóa học</th>
                <th>Nội dung</th>
                <th>Ngày bắt đầu</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCourses.map((course) => (
                <tr key={course.id}>
                  <td>{course.code}</td>
                  <td>{course.name}</td>
                  <td>{course.content}</td>
                  <td>{course.startDate}</td>
                  <td>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleEdit(course)}
                      className="me-2"
                    >
                      <i className="bi bi-pencil" />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => deleteCourse(course.id)}
                    >
                      <i className="bi bi-trash" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredCourses.length > pageSize && (
        <div className="mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        title={selectedCourse ? 'Chỉnh sửa khóa học' : 'Thêm khóa học mới'}
        onClose={() => setIsModalOpen(false)}
      >
        <CourseForm
          course={selectedCourse || undefined}
          onSave={handleSave}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
