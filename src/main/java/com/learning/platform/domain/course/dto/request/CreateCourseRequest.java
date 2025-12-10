package com.learning.platform.domain.course.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateCourseRequest(
    @NotBlank(message = "Course name is required")
    @Size(max = 100, message = "Course name must not exceed 100 characters")
    String name,

    @NotBlank(message = "Description is required")
    @Size(max = 500, message = "Description must not exceed 500 characters")
    String description,

    @NotBlank(message = "Instructor name is required")
    @Size(max = 50, message = "Instructor name must not exceed 50 characters")
    String instructor,

    @NotNull(message = "Credits is required")
    @Min(value = 1, message = "Credits must be at least 1")
    Integer credits,

    @NotNull(message = "Capacity is required")
    @Min(value = 1, message = "Capacity must be at least 1")
    Integer capacity
) {
}
