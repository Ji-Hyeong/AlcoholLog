package com.eumjurok.backend.api.common

import org.springframework.dao.DataIntegrityViolationException
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.MethodArgumentNotValidException
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.web.bind.annotation.RestControllerAdvice

/**
 * 컨트롤러 전반의 예외를 일관된 오류 응답으로 변환한다.
 */
@RestControllerAdvice
class GlobalExceptionHandler {

	@ExceptionHandler(ApiException::class)
	fun handleApiException(exception: ApiException): ResponseEntity<ApiErrorResponse> =
		ResponseEntity
			.status(exception.status)
			.body(ApiErrorResponse(code = exception.code, message = exception.message))

	@ExceptionHandler(MethodArgumentNotValidException::class)
	fun handleValidationException(exception: MethodArgumentNotValidException): ResponseEntity<ApiErrorResponse> {
		val fieldErrors = exception.bindingResult.fieldErrors.map { error ->
			FieldErrorResponse(
				field = error.field,
				message = error.defaultMessage ?: "올바르지 않은 값입니다.",
			)
		}

		return ResponseEntity.badRequest().body(
			ApiErrorResponse(
				code = "VALIDATION_ERROR",
				message = "요청 값이 올바르지 않습니다.",
				fieldErrors = fieldErrors,
			),
		)
	}

	@ExceptionHandler(DataIntegrityViolationException::class)
	fun handleDataIntegrityViolation(): ResponseEntity<ApiErrorResponse> =
		ResponseEntity.status(HttpStatus.CONFLICT).body(
			ApiErrorResponse(
				code = "DATA_CONFLICT",
				message = "이미 존재하거나 저장할 수 없는 데이터입니다.",
			),
		)
}
