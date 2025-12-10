package com.learning.platform.domain.enrollment.entity;

import com.learning.platform.common.entity.BaseTimeEntity;
import com.learning.platform.domain.course.entity.Course;
import com.learning.platform.domain.user.entity.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "enrollments")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Enrollment extends BaseTimeEntity {

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", nullable = false)
  private User user;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "course_id", nullable = false)
  private Course course;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 20)
  private EnrollmentStatus status = EnrollmentStatus.ENROLLED;

  @Builder
  private Enrollment(User user, Course course) {
    this.user = user;
    this.course = course;
    this.status = EnrollmentStatus.ENROLLED;
  }

  public static Enrollment create(User user, Course course) {
    return Enrollment.builder()
        .user(user)
        .course(course)
        .build();
  }

  public void cancel() {
    this.status = EnrollmentStatus.CANCELLED;
  }
}
