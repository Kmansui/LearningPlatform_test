package com.learning.platform.domain.course.controller;

import com.learning.platform.domain.course.dto.request.CreateCourseRequest;
import com.learning.platform.domain.course.dto.response.CourseResponse;
import com.learning.platform.domain.course.service.CourseService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
@Validated
public class CourseController {

  private final CourseService courseService;

  @PostMapping
  public ResponseEntity<CourseResponse> createCourse(@Valid @RequestBody CreateCourseRequest request) {
    CourseResponse response = courseService.createCourse(request);
    return ResponseEntity.status(HttpStatus.CREATED).body(response);
  }

  @GetMapping("/{id}")
  public ResponseEntity<CourseResponse> getCourseById(@PathVariable Long id) {
    CourseResponse response = courseService.getCourseById(id);
    return ResponseEntity.ok(response);
  }

  @GetMapping
  public ResponseEntity<List<CourseResponse>> getAllCourses() {
    List<CourseResponse> courses = courseService.getAllCourses();
    return ResponseEntity.ok(courses);
  }

  @GetMapping("/available")
  public ResponseEntity<List<CourseResponse>> getAvailableCourses() {
    List<CourseResponse> courses = courseService.getAvailableCourses();
    return ResponseEntity.ok(courses);
  }
}
