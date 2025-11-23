import React from 'react';
import { IStudent } from '../../types/student';

const StudentDetail = ({ student }: { student: IStudent }) => {
  return (
    <div>
      <h2>Thông tin chi tiết học viên</h2>
      <p>Mã học viên: {student.code}</p>
      <p>Tên học viên: {student.fullName}</p>
      <p>Ngày sinh: {student.dob}</p>
      <p>Quê quán: {student.hometown}</p>
      <p>Tỉnh thường trú: {student.province}</p>
    </div>
  );
};

export default StudentDetail;
