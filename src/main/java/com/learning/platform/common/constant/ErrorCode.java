package com.learning.platform.common.constant;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {

    INTERNAL_SERVER_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "C001", "Internal server error"),
    INVALID_INPUT_VALUE(HttpStatus.BAD_REQUEST, "C002", "Invalid input value"),
    USER_NOT_FOUND(HttpStatus.NOT_FOUND, "U001", "User not found"),
    DUPLICATE_EMAIL(HttpStatus.CONFLICT, "U002", "Email already exists"),
    INVALID_PASSWORD(HttpStatus.BAD_REQUEST, "U003", "Invalid password"),
    COURSE_NOT_FOUND(HttpStatus.NOT_FOUND, "CO001", "Course not found"),
    COURSE_NOT_AVAILABLE(HttpStatus.BAD_REQUEST, "CO002", "Course is not available for enrollment"),
    ENROLLMENT_NOT_FOUND(HttpStatus.NOT_FOUND, "E001", "Enrollment not found"),
    ALREADY_ENROLLED(HttpStatus.CONFLICT, "E002", "Already enrolled in this course");

    private final HttpStatus status;
    private final String code;
    private final String message;
}
