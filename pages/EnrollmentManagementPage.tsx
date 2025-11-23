import React, { useState } from 'react';
import EnrollmentList from '../components/Enrollment/EnrollmentList';
import EnrollmentForm from '../components/Enrollment/EnrollmentForm';
import EnrollmentFilter from '../components/Enrollment/EnrollmentFilter';
import { useEnrollments } from '../hooks/useEnrollments';
import { useStudents } from '../hooks/useStudents';
import { useCourses } from '../hooks/useCourses';
import { IEnrollment } from '../types/enrollment';

const EnrollmentManagementPage: React.FC = () => {
  const { enrollments, createEnrollment, updateEnrollment, removeEnrollment } =
    useEnrollments();
  const { students } = useStudents();
  const { courses } = useCourses();

  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<IEnrollment | null>(null);
  const [filter, setFilter] = useState<{ studentId?: string; courseId?: string }>({});

  const filteredEnrollments = enrollments.filter((e) => {
    if (filter.studentId && e.studentId !== filter.studentId) return false;
    if (filter.courseId && e.courseId !== filter.courseId) return false;
    return true;
  });

  return (
    <div className="enrollment-management-page">
      <div className="page-header">
        <h1>Quản lý đăng ký</h1>
        <button
          className="btn btn--primary"
          onClick={() => {
            setEditing(null);
            setOpenForm(true);
          }}
        >
          + Thêm đăng ký
        </button>
      </div>

      <EnrollmentFilter students={students} courses={courses} onFilter={setFilter} />

      <EnrollmentList
        enrollments={filteredEnrollments}
        students={students}
        courses={courses}
        onEdit={(e) => {
          setEditing(e);
          setOpenForm(true);
        }}
        onDelete={removeEnrollment}
      />

      <EnrollmentForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        initial={editing}
        students={students}
        courses={courses}
        onSubmit={(payload) => {
          if (editing) updateEnrollment(editing.id, payload);
          else createEnrollment(payload);
        }}
      />
    </div>
  );
};

export default EnrollmentManagementPage;
