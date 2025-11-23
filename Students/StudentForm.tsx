import React, { useState } from 'react';
import { IStudent } from '../../types/student';
import { generateID } from '../../utils/generateID';

const StudentForm = () => {
  const [student, setStudent] = useState<IStudent>({
    id: generateID(),
    code: '',
    fullName: '',
    dob: '',
    hometown: '',
    province: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(student);
    // Xử lý logic thêm học viên
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Mã học viên"
        value={student.code}
        onChange={(e) => setStudent({ ...student, code: e.target.value })}
      />
      <input
        type="text"
        placeholder="Tên học viên"
        value={student.fullName}
        onChange={(e) => setStudent({ ...student, fullName: e.target.value })}
      />
      <input
        type="date"
        value={student.dob}
        onChange={(e) => setStudent({ ...student, dob: e.target.value })}
      />
      <input
        type="text"
        placeholder="Quê quán"
        value={student.hometown}
        onChange={(e) => setStudent({ ...student, hometown: e.target.value })}
      />
      <input
        type="text"
        placeholder="Tỉnh thường trú"
        value={student.province}
        onChange={(e) => setStudent({ ...student, province: e.target.value })}
      />
      <button type="submit">Lưu</button>
    </form>
  );
};

export default StudentForm;
