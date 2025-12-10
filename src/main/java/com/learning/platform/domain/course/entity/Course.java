package com.learning.platform.domain.course.entity;

import com.learning.platform.common.entity.BaseTimeEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "courses")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Course extends BaseTimeEntity {

  @Column(nullable = false, length = 100)
  private String name;

  @Column(nullable = false, length = 500)
  private String description;

  @Column(nullable = false, length = 50)
  private String instructor;

  @Column(nullable = false)
  private Integer credits;

  @Column(nullable = false)
  private Integer capacity;

  @Column(nullable = false)
  private Integer currentEnrollment = 0;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 20)
  private CourseStatus status = CourseStatus.AVAILABLE;

  @Builder
  private Course(String name, String description, String instructor, Integer credits, Integer capacity) {
    this.name = name;
    this.description = description;
    this.instructor = instructor;
    this.credits = credits;
    this.capacity = capacity;
    this.currentEnrollment = 0;
    this.status = CourseStatus.AVAILABLE;
  }

  public static Course create(String name, String description, String instructor, Integer credits, Integer capacity) {
    return Course.builder()
        .name(name)
        .description(description)
        .instructor(instructor)
        .credits(credits)
        .capacity(capacity)
        .build();
  }

  public void increaseEnrollment() {
    this.currentEnrollment++;
    if (this.currentEnrollment >= this.capacity) {
      this.status = CourseStatus.FULL;
    }
  }

  public void decreaseEnrollment() {
    if (this.currentEnrollment > 0) {
      this.currentEnrollment--;
      if (this.status == CourseStatus.FULL) {
        this.status = CourseStatus.AVAILABLE;
      }
    }
  }

  public void close() {
    this.status = CourseStatus.CLOSED;
  }

  public boolean isAvailable() {
    return this.status == CourseStatus.AVAILABLE;
  }
}
