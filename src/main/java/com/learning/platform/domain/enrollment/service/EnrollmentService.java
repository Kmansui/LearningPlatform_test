package com.learning.platform.domain.enrollment.service;

import com.learning.platform.domain.enrollment.dto.request.CreateEnrollmentRequest;
import com.learning.platform.domain.enrollment.dto.response.EnrollmentResponse;
import java.util.List;

public interface EnrollmentService {
  EnrollmentResponse enrollCourse(CreateEnrollmentRequest request);
  EnrollmentResponse cancelEnrollment(Long enrollmentId);
  List<EnrollmentResponse> getEnrollmentsByUserId(Long userId);
  List<EnrollmentResponse> getEnrollmentsByCourseId(Long courseId);
}
