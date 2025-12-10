import api from './axios';
import type { Enrollment, CreateEnrollmentRequest } from '../types/enrollment';

export const enrollmentApi = {
  enrollCourse: async (request: CreateEnrollmentRequest): Promise<Enrollment> => {
    const response = await api.post<Enrollment>('/enrollments', request);
    return response.data;
  },

  cancelEnrollment: async (id: number): Promise<Enrollment> => {
    const response = await api.delete<Enrollment>(`/enrollments/${id}`);
    return response.data;
  },

  getEnrollmentsByUserId: async (userId: number): Promise<Enrollment[]> => {
    const response = await api.get<Enrollment[]>(`/enrollments/user/${userId}`);
    return response.data;
  },

  getEnrollmentsByCourseId: async (courseId: number): Promise<Enrollment[]> => {
    const response = await api.get<Enrollment[]>(`/enrollments/course/${courseId}`);
    return response.data;
  },
};
