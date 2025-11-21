package com.learning.platform.domain.user.exception;

import com.learning.platform.common.constant.ErrorCode;
import com.learning.platform.common.exception.NotFoundException;

public class UserNotFoundException extends NotFoundException {

    public UserNotFoundException(Long id) {
        super(ErrorCode.USER_NOT_FOUND, "User not found with id: " + id);
    }

    public UserNotFoundException(String email) {
        super(ErrorCode.USER_NOT_FOUND, "User not found with email: " + email);
    }
}
