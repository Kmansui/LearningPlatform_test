export type CourseStatus = 'AVAILABLE' | 'FULL' | 'CLOSED';

export interface Course {
  id: number;
  name: string;
  description: string;
  instructor: string;
  credits: number;
  capacity: number;
  currentEnrollment: number;
  status: CourseStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCourseRequest {
  name: string;
  description: string;
  instructor: string;
  credits: number;
  capacity: number;
}
