package com.learning.platform.domain.user.exception;

import com.learning.platform.common.constant.ErrorCode;
import com.learning.platform.common.exception.DuplicateException;

public class DuplicateEmailException extends DuplicateException {

    public DuplicateEmailException(String email) {
        super(ErrorCode.DUPLICATE_EMAIL, "Email already exists: " + email);
    }
}
