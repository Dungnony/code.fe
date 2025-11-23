export interface IStudent {
  id: string;
  code: string;
  fullName: string;
  dob?: string;
  hometown?: string;
  province?: string;
  email?: string;
  phone?: string;
}

export type CreateStudentPayload = Omit<IStudent, 'id' | 'code'>;
export type UpdateStudentPayload = Partial<CreateStudentPayload>;
