package com.learning.platform.domain.user.service;

import com.learning.platform.domain.user.dto.request.CreateUserRequest;
import com.learning.platform.domain.user.dto.response.UserResponse;

public interface UserService {

    UserResponse createUser(CreateUserRequest request);

    UserResponse getUserById(Long id);

    UserResponse getUserByEmail(String email);
}
