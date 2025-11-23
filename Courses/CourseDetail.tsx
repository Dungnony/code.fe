import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCourses } from '../../hooks/useCourses';
import { Button } from '../UI/Button';

export const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { courses } = useCourses();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="alert alert-warning">
        <i className="bi bi-exclamation-triangle me-2" />
        Khóa học không tìm thấy
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col">
          <Button variant="secondary" onClick={() => navigate(-1)}>
            <i className="bi bi-arrow-left me-2" />
            Quay lại
          </Button>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <h3 className="card-title mb-4">{course.name}</h3>

          <div className="row mb-3">
            <div className="col-md-6">
              <h6 className="text-muted">Mã khóa</h6>
              <p>{course.code}</p>
            </div>
            <div className="col-md-6">
              <h6 className="text-muted">Ngày bắt đầu</h6>
              <p>{course.startDate || 'N/A'}</p>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <h6 className="text-muted">Ngày kết thúc</h6>
              <p>{course.endDate || 'N/A'}</p>
            </div>
          </div>

          <div className="mb-3">
            <h6 className="text-muted">Nội dung</h6>
            <p>{course.content || 'Không có nội dung'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
