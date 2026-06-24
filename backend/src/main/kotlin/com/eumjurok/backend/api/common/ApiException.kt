package com.eumjurok.backend.api.common

import org.springframework.http.HttpStatus

/**
 * API에서 의도적으로 노출하는 오류 코드와 HTTP 상태를 함께 전달한다.
 */
sealed class ApiException(
	val status: HttpStatus,
	val code: String,
	override val message: String,
) : RuntimeException(message)

class ResourceNotFoundException(
	code: String,
	message: String,
) : ApiException(HttpStatus.NOT_FOUND, code, message)

class ConflictException(
	code: String,
	message: String,
) : ApiException(HttpStatus.CONFLICT, code, message)

class InvalidRequestException(
	code: String,
	message: String,
) : ApiException(HttpStatus.BAD_REQUEST, code, message)
