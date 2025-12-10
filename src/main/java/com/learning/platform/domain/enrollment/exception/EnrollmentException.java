package com.learning.platform.domain.enrollment.exception;

import com.learning.platform.common.constant.ErrorCode;
import com.learning.platform.common.exception.BusinessException;

public class EnrollmentException extends BusinessException {
  public EnrollmentException(ErrorCode errorCode) {
    super(errorCode);
  }
}
