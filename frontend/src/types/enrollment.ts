import { User } from './user';
import { Course } from './course';

export type EnrollmentStatus = 'ENROLLED' | 'CANCELLED';

export interface Enrollment {
  id: number;
  user: User;
  course: Course;
  status: EnrollmentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEnrollmentRequest {
  userId: number;
  courseId: number;
}
