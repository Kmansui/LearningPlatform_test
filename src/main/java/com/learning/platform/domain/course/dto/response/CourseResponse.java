package com.learning.platform.domain.course.dto.response;

import com.learning.platform.domain.course.entity.Course;
import com.learning.platform.domain.course.entity.CourseStatus;
import java.time.LocalDateTime;

public record CourseResponse(
    Long id,
    String name,
    String description,
    String instructor,
    Integer credits,
    Integer capacity,
    Integer currentEnrollment,
    CourseStatus status,
    LocalDateTime createdAt,
    LocalDateTime updatedAt
) {
  public static CourseResponse from(Course course) {
    return new CourseResponse(
        course.getId(),
        course.getName(),
        course.getDescription(),
        course.getInstructor(),
        course.getCredits(),
        course.getCapacity(),
        course.getCurrentEnrollment(),
        course.getStatus(),
        course.getCreatedAt(),
        course.getUpdatedAt()
    );
  }
}
