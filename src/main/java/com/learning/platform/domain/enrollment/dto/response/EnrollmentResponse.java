package com.learning.platform.domain.enrollment.dto.response;

import com.learning.platform.domain.course.dto.response.CourseResponse;
import com.learning.platform.domain.enrollment.entity.Enrollment;
import com.learning.platform.domain.enrollment.entity.EnrollmentStatus;
import com.learning.platform.domain.user.dto.response.UserResponse;
import java.time.LocalDateTime;

public record EnrollmentResponse(
    Long id,
    UserResponse user,
    CourseResponse course,
    EnrollmentStatus status,
    LocalDateTime createdAt,
    LocalDateTime updatedAt
) {
  public static EnrollmentResponse from(Enrollment enrollment) {
    return new EnrollmentResponse(
        enrollment.getId(),
        UserResponse.from(enrollment.getUser()),
        CourseResponse.from(enrollment.getCourse()),
        enrollment.getStatus(),
        enrollment.getCreatedAt(),
        enrollment.getUpdatedAt()
    );
  }
}
