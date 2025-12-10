package com.learning.platform.domain.course.service;

import com.learning.platform.common.constant.ErrorCode;
import com.learning.platform.domain.course.dto.request.CreateCourseRequest;
import com.learning.platform.domain.course.dto.response.CourseResponse;
import com.learning.platform.domain.course.entity.Course;
import com.learning.platform.domain.course.entity.CourseStatus;
import com.learning.platform.domain.course.exception.CourseException;
import com.learning.platform.domain.course.repository.CourseRepository;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CourseServiceImpl implements CourseService {

  private final CourseRepository courseRepository;

  @Override
  @Transactional
  public CourseResponse createCourse(CreateCourseRequest request) {
    Course course = Course.create(
        request.name(),
        request.description(),
        request.instructor(),
        request.credits(),
        request.capacity()
    );

    Course savedCourse = courseRepository.save(course);
    return CourseResponse.from(savedCourse);
  }

  @Override
  public CourseResponse getCourseById(Long id) {
    Course course = courseRepository.findById(id)
        .orElseThrow(() -> new CourseException(ErrorCode.COURSE_NOT_FOUND));
    return CourseResponse.from(course);
  }

  @Override
  public List<CourseResponse> getAllCourses() {
    return courseRepository.findAll().stream()
        .map(CourseResponse::from)
        .collect(Collectors.toList());
  }

  @Override
  public List<CourseResponse> getAvailableCourses() {
    return courseRepository.findByStatus(CourseStatus.AVAILABLE).stream()
        .map(CourseResponse::from)
        .collect(Collectors.toList());
  }
}
