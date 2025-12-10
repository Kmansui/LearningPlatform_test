package com.learning.platform.domain.enrollment.controller;

import com.learning.platform.domain.enrollment.dto.request.CreateEnrollmentRequest;
import com.learning.platform.domain.enrollment.dto.response.EnrollmentResponse;
import com.learning.platform.domain.enrollment.service.EnrollmentService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/enrollments")
@RequiredArgsConstructor
@Validated
public class EnrollmentController {

  private final EnrollmentService enrollmentService;

  @PostMapping
  public ResponseEntity<EnrollmentResponse> enrollCourse(@Valid @RequestBody CreateEnrollmentRequest request) {
    EnrollmentResponse response = enrollmentService.enrollCourse(request);
    return ResponseEntity.status(HttpStatus.CREATED).body(response);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<EnrollmentResponse> cancelEnrollment(@PathVariable Long id) {
    EnrollmentResponse response = enrollmentService.cancelEnrollment(id);
    return ResponseEntity.ok(response);
  }

  @GetMapping("/user/{userId}")
  public ResponseEntity<List<EnrollmentResponse>> getEnrollmentsByUserId(@PathVariable Long userId) {
    List<EnrollmentResponse> enrollments = enrollmentService.getEnrollmentsByUserId(userId);
    return ResponseEntity.ok(enrollments);
  }

  @GetMapping("/course/{courseId}")
  public ResponseEntity<List<EnrollmentResponse>> getEnrollmentsByCourseId(@PathVariable Long courseId) {
    List<EnrollmentResponse> enrollments = enrollmentService.getEnrollmentsByCourseId(courseId);
    return ResponseEntity.ok(enrollments);
  }
}
