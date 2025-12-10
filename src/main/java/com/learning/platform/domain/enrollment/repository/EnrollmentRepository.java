package com.learning.platform.domain.enrollment.repository;

import com.learning.platform.domain.enrollment.entity.Enrollment;
import com.learning.platform.domain.enrollment.entity.EnrollmentStatus;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
  List<Enrollment> findByUserId(Long userId);
  List<Enrollment> findByCourseId(Long courseId);
  Optional<Enrollment> findByUserIdAndCourseId(Long userId, Long courseId);
  boolean existsByUserIdAndCourseIdAndStatus(Long userId, Long courseId, EnrollmentStatus status);
}
