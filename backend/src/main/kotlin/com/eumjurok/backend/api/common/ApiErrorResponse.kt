package com.eumjurok.backend.api.common

import io.swagger.v3.oas.annotations.media.Schema

/**
 * 모든 API 오류가 공유하는 응답 형식이다.
 */
@Schema(description = "API 오류 응답")
data class ApiErrorResponse(
	@field:Schema(description = "애플리케이션 오류 코드", example = "FRIEND_NOT_FOUND")
	val code: String,

	@field:Schema(description = "사용자에게 전달할 오류 메시지")
	val message: String,

	@field:Schema(description = "필드 단위 검증 오류")
	val fieldErrors: List<FieldErrorResponse> = emptyList(),
)

data class FieldErrorResponse(
	val field: String,
	val message: String,
)
