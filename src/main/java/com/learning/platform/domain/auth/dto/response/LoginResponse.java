package com.learning.platform.domain.auth.dto.response;

import com.learning.platform.domain.user.dto.response.UserResponse;

public record LoginResponse(
    String accessToken,
    UserResponse user
) {
    public static LoginResponse of(String accessToken, UserResponse user) {
        return new LoginResponse(accessToken, user);
    }
}
