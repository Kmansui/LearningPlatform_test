package com.learning.platform.domain.enrollment.dto.request;

import jakarta.validation.constraints.NotNull;

public record CreateEnrollmentRequest(
    @NotNull(message = "User ID is required")
    Long userId,

    @NotNull(message = "Course ID is required")
    Long courseId
) {
}
