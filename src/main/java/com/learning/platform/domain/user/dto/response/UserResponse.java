package com.learning.platform.domain.user.dto.response;

import com.learning.platform.domain.user.entity.User;
import com.learning.platform.domain.user.entity.UserStatus;

import java.time.LocalDateTime;

public record UserResponse(
    Long id,
    String name,
    String email,
    UserStatus status,
    LocalDateTime createdAt,
    LocalDateTime updatedAt
) {
    public static UserResponse from(User user) {
        return new UserResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getStatus(),
            user.getCreatedAt(),
            user.getUpdatedAt()
        );
    }
}
