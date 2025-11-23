export interface ICourse {
  id: string;
  code: string;
  name: string;
  startDate?: string;
  endDate?: string;
  content?: string;
  instructor?: string;
}

export type CreateCoursePayload = Omit<ICourse, 'id' | 'code'>;
export type UpdateCoursePayload = Partial<CreateCoursePayload>;
