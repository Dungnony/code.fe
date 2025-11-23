import React from 'react';
import { Link } from 'react-router-dom';
import { useStudents } from '../hooks/useStudents';
import { useCourses } from '../hooks/useCourses';
import { useEnrollments } from '../hooks/useEnrollments';
import { useCertificates } from '../hooks/useCertificates';

const DashboardPage: React.FC = () => {
  const { students } = useStudents();
  const { courses } = useCourses();
  const { enrollments } = useEnrollments();
  const { certificates } = useCertificates();

  const pass = certificates.filter((c) => c.result === 'PASS').length;
  const fail = certificates.filter((c) => c.result === 'FAIL').length;

  const recentStudents = students.slice(0, 5);
  const recentCourses = courses.slice(0, 5);

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Tổng quan hệ thống</h1>
        <div className="page-header__actions">
          <Link to="/students" className="btn btn--primary">
            + Thêm học viên
          </Link>
          <Link to="/courses" className="btn">
            + Thêm khóa học
          </Link>
        </div>
      </div>

      <div className="statistics-overview">
        <div className="stat-card">
          <div className="stat-card__label">Tổng học viên</div>
          <div className="stat-card__value">{students.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__label">Tổng khóa học</div>
          <div className="stat-card__value">{courses.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__label">Tổng đăng ký</div>
          <div className="stat-card__value">{enrollments.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__label">Chứng chỉ</div>
          <div className="stat-card__value">{certificates.length}</div>
          <div className="stat-card__sub">Đạt: {pass} — Không đạt: {fail}</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="card">
            <h3>Học viên mới</h3>
            {recentStudents.length === 0 && <div className="muted">Chưa có học viên</div>}
            {recentStudents.map((s) => (
              <div key={s.id} style={{ padding: '6px 0', borderBottom: '1px solid #1f2937' }}>
                <b>{s.code}</b> — {s.fullName}
                <div className="muted" style={{ fontSize: 13 }}>
                  {s.hometown} • {s.province}
                </div>
              </div>
            ))}
            <div style={{ marginTop: 8 }}>
              <Link to="/students" className="btn btn--ghost">
                Xem tất cả
              </Link>
            </div>
          </div>
        </div>

        <div className="dashboard-side">
          <div className="card">
            <h3>Khóa học mới</h3>
            {recentCourses.length === 0 && <div className="muted">Chưa có khóa học</div>}
            {recentCourses.map((c) => (
              <div key={c.id} style={{ padding: '6px 0', borderBottom: '1px solid #1f2937' }}>
                <b>{c.code}</b> — {c.content}
                <div className="muted" style={{ fontSize: 13 }}>
                  {c.startDate} → {c.endDate}
                </div>
              </div>
            ))}
            <div style={{ marginTop: 8 }}>
              <Link to="/courses" className="btn btn--ghost">
                Xem tất cả
              </Link>
            </div>
          </div>

          <div className="card">
            <h3>Đi nhanh</h3>
            <div style={{ display: 'grid', gap: 8 }}>
              <Link to="/enrollments" className="btn">
                Đăng ký học viên
              </Link>
              <Link to="/certificates" className="btn">
                Cấp chứng chỉ
              </Link>
              <Link to="/statistics" className="btn">
                Xem thống kê
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
