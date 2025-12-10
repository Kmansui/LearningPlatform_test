package com.learning.platform.domain.course.service;

import com.learning.platform.domain.course.dto.request.CreateCourseRequest;
import com.learning.platform.domain.course.dto.response.CourseResponse;
import java.util.List;

public interface CourseService {
  CourseResponse createCourse(CreateCourseRequest request);
  CourseResponse getCourseById(Long id);
  List<CourseResponse> getAllCourses();
  List<CourseResponse> getAvailableCourses();
}
