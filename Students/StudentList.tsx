import React, { useEffect, useState } from 'react';
import { IStudent } from '../../types/student';

const StudentList = () => {
  const [students, setStudents] = useState<IStudent[]>([]);

  useEffect(() => {
    // Giả lập lấy dữ liệu học viên
    setStudents([
      { id: '1', code: 'S001', fullName: 'John Doe', dob: '2000-01-01', hometown: 'Hà Nội', province: 'Hà Nội' },
      // Thêm các học viên khác
    ]);
  }, []);

  return (
    <div>
      <h2>Danh sách học viên</h2>
      <table>
        <thead>
          <tr>
            <th>Mã học viên</th>
            <th>Tên</th>
            <th>Ngày sinh</th>
            <th>Quê quán</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.code}</td>
              <td>{student.fullName}</td>
              <td>{student.dob}</td>
              <td>{student.hometown}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
