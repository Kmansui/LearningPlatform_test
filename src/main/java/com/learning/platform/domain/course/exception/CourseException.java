package com.learning.platform.domain.course.exception;

import com.learning.platform.common.constant.ErrorCode;
import com.learning.platform.common.exception.BusinessException;

public class CourseException extends BusinessException {
  public CourseException(ErrorCode errorCode) {
    super(errorCode);
  }
}
