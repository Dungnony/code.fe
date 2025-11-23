import React, { useState } from 'react';
import StudentList from '../components/Students/StudentList';
import StudentForm from '../components/Students/StudentForm';
import StudentDetail from '../components/Students/StudentDetail';
import { useStudents } from '../hooks/useStudents';
import { useCourses } from '../hooks/useCourses';
import { useEnrollments } from '../hooks/useEnrollments';
import { useCertificates } from '../hooks/useCertificates';
import { IStudent } from '../types/student';

const StudentManagementPage: React.FC = () => {
  const { students, createStudent, updateStudent, removeStudent } = useStudents();
  const { courses } = useCourses();
  const { enrollments } = useEnrollments();
  const { certificates } = useCertificates();

  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<IStudent | null>(null);
  const [viewing, setViewing] = useState<IStudent | null>(null);

  return (
    <div className="student-management-page">
      <div className="page-header">
        <h1>Quản lý học viên</h1>
        <div className="page-header__actions">
          <button
            className="btn btn--primary"
            onClick={() => {
              setEditing(null);
              setOpenForm(true);
            }}
          >
            + Thêm học viên
          </button>
        </div>
      </div>

      <StudentList
        students={students}
        onEdit={(s) => {
          setEditing(s);
          setOpenForm(true);
        }}
        onDelete={removeStudent}
        onView={(s) => setViewing(s)}
      />

      <StudentForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        initial={editing}
        onSubmit={(payload) => {
          if (editing) updateStudent(editing.id, payload);
          else createStudent(payload);
        }}
      />

      {viewing && (
        <StudentDetail
          student={viewing}
          courses={courses}
          enrollments={enrollments}
          certificates={certificates}
          onClose={() => setViewing(null)}
        />
      )}
    </div>
  );
};

export default StudentManagementPage;
