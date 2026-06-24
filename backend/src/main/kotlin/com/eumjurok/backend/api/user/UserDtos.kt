package com.eumjurok.backend.api.user

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size
import java.time.Instant

@Schema(description = "개발 및 초기 가입 흐름에서 사용할 사용자 생성 요청")
data class CreateUserRequest(
	@field:Email
	@field:NotBlank
	@field:Schema(example = "ji@example.com")
	val email: String,

	@field:NotBlank
	@field:Size(max = 50)
	@field:Schema(example = "지형")
	val nickname: String,
)

@Schema(description = "사용자 응답")
data class UserResponse(
	val id: Long,
	val email: String,
	val nickname: String,
	val createdAt: Instant?,
)
