package com.learning.platform.domain.auth.service;

import com.learning.platform.domain.auth.dto.request.LoginRequest;
import com.learning.platform.domain.auth.dto.response.LoginResponse;

public interface AuthService {

    LoginResponse login(LoginRequest request);
}
