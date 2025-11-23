import React, { useState } from 'react';
import CourseList from '../components/Courses/CourseList';
import CourseForm from '../components/Courses/CourseForm';
import CourseDetail from '../components/Courses/CourseDetail';
import { useCourses } from '../hooks/useCourses';
import { useStudents } from '../hooks/useStudents';
import { useEnrollments } from '../hooks/useEnrollments';
import { ICourse } from '../types/course';

const CourseManagementPage: React.FC = () => {
  const { courses, createCourse, updateCourse, removeCourse } = useCourses();
  const { students } = useStudents();
  const { enrollments } = useEnrollments();

  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<ICourse | null>(null);
  const [viewing, setViewing] = useState<ICourse | null>(null);

  return (
    <div className="course-management-page">
      <div className="page-header">
        <h1>Quản lý khóa học</h1>
        <button
          className="btn btn--primary"
          onClick={() => {
            setEditing(null);
            setOpenForm(true);
          }}
        >
          + Thêm khóa học
        </button>
      </div>

      <CourseList
        courses={courses}
        onEdit={(c) => {
          setEditing(c);
          setOpenForm(true);
        }}
        onDelete={removeCourse}
        onView={(c) => setViewing(c)}
      />

      <CourseForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        initial={editing}
        onSubmit={(payload) => {
          if (editing) updateCourse(editing.id, payload);
          else createCourse(payload);
        }}
      />

      {viewing && (
        <CourseDetail
          course={viewing}
          students={students}
          enrollments={enrollments}
          onClose={() => setViewing(null)}
        />
      )}
    </div>
  );
};

export default CourseManagementPage;
