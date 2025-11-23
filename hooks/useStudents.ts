import { useEffect, useMemo, useState } from 'react';
import { generateStudentCode } from '../utils/generateID';
import { unique } from '../utils/helpers';

export interface Student {
  id: string;
  code: string;
  fullName: string;
  dob?: string;
  hometown?: string;
  province?: string;
  email?: string;
  phone?: string;
}

export interface StudentFilters {
  hometown?: string;
  province?: string;
}

const MOCK_STUDENTS: Student[] = [
  {
    id: '1',
    code: 'STU-2025-0001',
    fullName: 'Nguyễn Văn A',
    dob: '2005-01-10',
    hometown: 'Đà Nẵng',
    province: 'Đà Nẵng',
    email: 'a@example.com',
    phone: '0900000001',
  },
  {
    id: '2',
    code: 'STU-2025-0002',
    fullName: 'Trần Thị B',
    dob: '2004-05-20',
    hometown: 'Quảng Nam',
    province: 'Quảng Nam',
    email: 'b@example.com',
    phone: '0900000002',
  },
];

export const useStudents = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<StudentFilters>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // TODO: fetch từ API, tạm mock
    setLoading(true);
    setTimeout(() => {
      setStudents(MOCK_STUDENTS);
      setLoading(false);
    }, 300);
  }, []);

  const addStudent = (payload: Omit<Student, 'id' | 'code'>) => {
    const newStudent: Student = {
      id: crypto.randomUUID(),
      code: generateStudentCode(),
      ...payload,
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const updateStudent = (id: string, patch: Partial<Student>) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...patch } : s))
    );
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchSearch =
        !searchTerm ||
        s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchHometown =
        !filters.hometown || s.hometown === filters.hometown;
      const matchProvince =
        !filters.province || s.province === filters.province;
      return matchSearch && matchHometown && matchProvince;
    });
  }, [students, searchTerm, filters]);

  const hometownOptions = useMemo(
    () => unique(students.map((s) => s.hometown || '').filter(Boolean)),
    [students]
  );

  const provinceOptions = useMemo(
    () => unique(students.map((s) => s.province || '').filter(Boolean)),
    [students]
  );

  return {
    students,
    filteredStudents,
    hometownOptions,
    provinceOptions,
    loading,
    searchTerm,
    setSearchTerm,
    filters,
    setFilters,
    addStudent,
    updateStudent,
    deleteStudent,
  };
};