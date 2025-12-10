import api from './axios';
import type { Course, CreateCourseRequest } from '../types/course';

export const courseApi = {
  createCourse: async (request: CreateCourseRequest): Promise<Course> => {
    const response = await api.post<Course>('/courses', request);
    return response.data;
  },

  getCourseById: async (id: number): Promise<Course> => {
    const response = await api.get<Course>(`/courses/${id}`);
    return response.data;
  },

  getAllCourses: async (): Promise<Course[]> => {
    const response = await api.get<Course[]>('/courses');
    return response.data;
  },

  getAvailableCourses: async (): Promise<Course[]> => {
    const response = await api.get<Course[]>('/courses/available');
    return response.data;
  },
};
