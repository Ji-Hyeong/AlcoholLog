package com.eumjurok.backend.api.user

import com.eumjurok.backend.application.user.UserService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import java.net.URI

@Tag(name = "Users", description = "로그인 구현 전 핵심 API 테스트용 사용자 API")
@RestController
@RequestMapping("/api/users")
class UserController(
	private val userService: UserService,
) {

	@Operation(summary = "사용자 생성")
	@PostMapping
	fun create(
		@Valid @RequestBody request: CreateUserRequest,
	): ResponseEntity<UserResponse> {
		val response = userService.create(request)
		return ResponseEntity.created(URI.create("/api/users/${response.id}")).body(response)
	}

	@Operation(summary = "사용자 조회")
	@GetMapping("/{userId}")
	fun get(
		@PathVariable userId: Long,
	): UserResponse = userService.get(userId)
}
