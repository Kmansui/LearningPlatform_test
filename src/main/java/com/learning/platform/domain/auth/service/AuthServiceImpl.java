package com.learning.platform.domain.auth.service;

import com.learning.platform.common.constant.ErrorCode;
import com.learning.platform.common.exception.BusinessException;
import com.learning.platform.domain.auth.dto.request.LoginRequest;
import com.learning.platform.domain.auth.dto.response.LoginResponse;
import com.learning.platform.domain.user.dto.response.UserResponse;
import com.learning.platform.domain.user.entity.User;
import com.learning.platform.domain.user.exception.UserNotFoundException;
import com.learning.platform.domain.user.repository.UserRepository;
import com.learning.platform.security.jwt.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final JwtTokenProvider jwtTokenProvider;

    @Override
    public LoginResponse login(LoginRequest request) {
        log.info("Login attempt for email: {}", request.email());

        User user = userRepository.findByEmail(request.email())
            .orElseThrow(() -> new UserNotFoundException(request.email()));

        if (!user.getPassword().equals(request.password())) {
            throw new BusinessException(ErrorCode.INVALID_PASSWORD, "Invalid password");
        }

        String accessToken = jwtTokenProvider.createToken(user.getEmail());
        UserResponse userResponse = UserResponse.from(user);

        log.info("Login successful for user: {}", user.getEmail());
        return LoginResponse.of(accessToken, userResponse);
    }
}
