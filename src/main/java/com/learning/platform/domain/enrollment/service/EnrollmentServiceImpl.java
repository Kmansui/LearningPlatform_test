package com.learning.platform.domain.enrollment.service;

import com.learning.platform.common.constant.ErrorCode;
import com.learning.platform.domain.course.entity.Course;
import com.learning.platform.domain.course.exception.CourseException;
import com.learning.platform.domain.course.repository.CourseRepository;
import com.learning.platform.domain.enrollment.dto.request.CreateEnrollmentRequest;
import com.learning.platform.domain.enrollment.dto.response.EnrollmentResponse;
import com.learning.platform.domain.enrollment.entity.Enrollment;
import com.learning.platform.domain.enrollment.entity.EnrollmentStatus;
import com.learning.platform.domain.enrollment.exception.EnrollmentException;
import com.learning.platform.domain.enrollment.repository.EnrollmentRepository;
import com.learning.platform.domain.user.entity.User;
import com.learning.platform.domain.user.exception.UserException;
import com.learning.platform.domain.user.repository.UserRepository;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class EnrollmentServiceImpl implements EnrollmentService {

  private final EnrollmentRepository enrollmentRepository;
  private final UserRepository userRepository;
  private final CourseRepository courseRepository;

  @Override
  @Transactional
  public EnrollmentResponse enrollCourse(CreateEnrollmentRequest request) {
    User user = userRepository.findById(request.userId())
        .orElseThrow(() -> new UserException(ErrorCode.USER_NOT_FOUND));

    Course course = courseRepository.findById(request.courseId())
        .orElseThrow(() -> new CourseException(ErrorCode.COURSE_NOT_FOUND));

    if (!course.isAvailable()) {
      throw new CourseException(ErrorCode.COURSE_NOT_AVAILABLE);
    }

    boolean alreadyEnrolled = enrollmentRepository.existsByUserIdAndCourseIdAndStatus(
        request.userId(),
        request.courseId(),
        EnrollmentStatus.ENROLLED
    );

    if (alreadyEnrolled) {
      throw new EnrollmentException(ErrorCode.ALREADY_ENROLLED);
    }

    Enrollment enrollment = Enrollment.create(user, course);
    course.increaseEnrollment();

    Enrollment savedEnrollment = enrollmentRepository.save(enrollment);
    return EnrollmentResponse.from(savedEnrollment);
  }

  @Override
  @Transactional
  public EnrollmentResponse cancelEnrollment(Long enrollmentId) {
    Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
        .orElseThrow(() -> new EnrollmentException(ErrorCode.ENROLLMENT_NOT_FOUND));

    enrollment.cancel();
    enrollment.getCourse().decreaseEnrollment();

    return EnrollmentResponse.from(enrollment);
  }

  @Override
  public List<EnrollmentResponse> getEnrollmentsByUserId(Long userId) {
    return enrollmentRepository.findByUserId(userId).stream()
        .map(EnrollmentResponse::from)
        .collect(Collectors.toList());
  }

  @Override
  public List<EnrollmentResponse> getEnrollmentsByCourseId(Long courseId) {
    return enrollmentRepository.findByCourseId(courseId).stream()
        .map(EnrollmentResponse::from)
        .collect(Collectors.toList());
  }
}
