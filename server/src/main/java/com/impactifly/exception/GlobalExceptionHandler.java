package com.impactifly.exception;

import java.time.OffsetDateTime;
import java.util.HashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

  @ExceptionHandler(NotFoundException.class)
  ResponseEntity<ApiError> notFound(NotFoundException exception) {
    return error(HttpStatus.NOT_FOUND, exception.getMessage(), Map.of());
  }

  @ExceptionHandler({BadRequestException.class, BadCredentialsException.class})
  ResponseEntity<ApiError> badRequest(RuntimeException exception) {
    return error(HttpStatus.BAD_REQUEST, exception.getMessage(), Map.of());
  }

  @ExceptionHandler(MethodArgumentNotValidException.class)
  ResponseEntity<ApiError> validation(MethodArgumentNotValidException exception) {
    var fields = new HashMap<String, String>();
    exception.getBindingResult().getFieldErrors().forEach(fieldError ->
        fields.put(fieldError.getField(), fieldError.getDefaultMessage()));
    return error(HttpStatus.BAD_REQUEST, "Validation failed", fields);
  }

  @ExceptionHandler(Exception.class)
  ResponseEntity<ApiError> fallback(Exception exception) {
    return error(HttpStatus.INTERNAL_SERVER_ERROR, "Unexpected server error", Map.of());
  }

  private ResponseEntity<ApiError> error(HttpStatus status, String message, Map<String, String> fields) {
    return ResponseEntity.status(status).body(new ApiError(
        OffsetDateTime.now(),
        status.value(),
        status.getReasonPhrase(),
        message,
        fields
    ));
  }
}
