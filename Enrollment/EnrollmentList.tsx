import React, { useState, useMemo } from 'react';
import { useEnrollments, type Enrollment } from '../../hooks/useEnrollments';
import { useStudents } from '../../hooks/useStudents';
import { useCourses } from '../../hooks/useCourses';
import { Modal } from '../UI/Modal';
import { Button } from '../UI/Button';
import { Pagination } from '../UI/Pagination';
import { EnrollmentForm } from './EnrollmentForm';
import { EnrollmentFilter } from './EnrollmentFilter';

const statusBadgeMap: Record<string, string> = {
  active: 'bg-info',
  completed: 'bg-success',
  failed: 'bg-danger',
  dropped: 'bg-warning',
};

const statusLabelMap: Record<string, string> = {
  active: 'Đang học',
  completed: 'Hoàn thành',
  failed: 'Không đạt',
  dropped: 'Bỏ học',
};

export const EnrollmentList: React.FC = () => {
  const { enrollments, addEnrollment, updateEnrollment, deleteEnrollment } = useEnrollments();
  const { students } = useStudents();
  const { courses } = useCourses();
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState<Enrollment | null>(null);
  const [filters, setFilters] = useState<Record<string, unknown>>({});

  const pageSize = 10;

  const filteredEnrollments = useMemo(() => {
    return enrollments.filter((enrollment) => {
      if (filters.studentId && enrollment.studentId !== filters.studentId) return false;
      if (filters.courseId && enrollment.courseId !== filters.courseId) return false;
      if (filters.status && enrollment.status !== filters.status) return false;
      return true;
    });
  }, [enrollments, filters]);

  const paginatedEnrollments = filteredEnrollments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleAdd = () => {
    setSelectedEnrollment(null);
    setIsModalOpen(true);
  };

  const handleEdit = (enrollment: Enrollment) => {
    setSelectedEnrollment(enrollment);
    setIsModalOpen(true);
  };

  const handleSave = (data: Omit<Enrollment, 'id'>) => {
    if (selectedEnrollment) {
      updateEnrollment(selectedEnrollment.id, data);
    } else {
      addEnrollment(data);
    }
    setIsModalOpen(false);
  };

  const getStudentName = (studentId: string) => {
    return students.find((s) => s.id === studentId)?.fullName || 'N/A';
  };

  const getCourseName = (courseId: string) => {
    return courses.find((c) => c.id === courseId)?.name || 'N/A';
  };

  const totalPages = Math.ceil(filteredEnrollments.length / pageSize);

  return (
    <div>
      <div className="mb-4">
        <EnrollmentFilter onFilter={setFilters} />
      </div>

      <div className="row mb-4">
        <div className="col text-end">
          <Button variant="primary" onClick={handleAdd}>
            <i className="bi bi-plus-lg me-2" />
            Thêm kết quả học tập
          </Button>
        </div>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Sinh viên</th>
                <th>Khóa học</th>
                <th>Ngày đăng ký</th>
                <th>Trạng thái</th>
                <th>Điểm</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {paginatedEnrollments.map((enrollment) => (
                <tr key={enrollment.id}>
                  <td>{getStudentName(enrollment.studentId)}</td>
                  <td>{getCourseName(enrollment.courseId)}</td>
                  <td>{enrollment.enrollmentDate}</td>
                  <td>
                    <span className={`badge ${statusBadgeMap[enrollment.status]}`}>
                      {statusLabelMap[enrollment.status]}
                    </span>
                  </td>
                  <td>{enrollment.grade ? enrollment.grade.toFixed(1) : 'N/A'}</td>
                  <td>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleEdit(enrollment)}
                      className="me-2"
                    >
                      <i className="bi bi-pencil" />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => deleteEnrollment(enrollment.id)}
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

      {filteredEnrollments.length > pageSize && (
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
        title={selectedEnrollment ? 'Chỉnh sửa kết quả học tập' : 'Thêm kết quả học tập mới'}
        onClose={() => setIsModalOpen(false)}
      >
        <EnrollmentForm
          enrollment={selectedEnrollment || undefined}
          onSave={handleSave}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
