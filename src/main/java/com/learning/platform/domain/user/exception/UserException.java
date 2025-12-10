package com.learning.platform.domain.user.exception;

import com.learning.platform.common.constant.ErrorCode;
import com.learning.platform.common.exception.BusinessException;

public class UserException extends BusinessException {
  public UserException(ErrorCode errorCode) {
    super(errorCode);
  }
}
