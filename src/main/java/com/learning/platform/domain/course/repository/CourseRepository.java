package com.learning.platform.domain.course.repository;

import com.learning.platform.domain.course.entity.Course;
import com.learning.platform.domain.course.entity.CourseStatus;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
  List<Course> findByStatus(CourseStatus status);
}
