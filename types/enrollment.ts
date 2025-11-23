import { ENROLLMENT_STATUS } from '../utils/constants';

export interface IEnrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrolledDate?: string;
  status: keyof typeof ENROLLMENT_STATUS;
}

export type CreateEnrollmentPayload = Omit<IEnrollment, 'id'>;
export type UpdateEnrollmentPayload = Partial<CreateEnrollmentPayload>;
