package com.eumjurok.backend.api.session

import com.eumjurok.backend.application.session.DrinkingSessionService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.Parameter
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestHeader
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import java.net.URI

@Tag(name = "Drinking Sessions", description = "술자리 기록 관리 API")
@RestController
@RequestMapping("/api/drinking-sessions")
class DrinkingSessionController(
	private val drinkingSessionService: DrinkingSessionService,
) {

	@Operation(summary = "술자리 기록 생성")
	@PostMapping
	fun create(
		@Parameter(description = "로그인 구현 전 사용할 사용자 식별자")
		@RequestHeader("X-User-Id") userId: Long,
		@Valid @RequestBody request: CreateDrinkingSessionRequest,
	): ResponseEntity<DrinkingSessionResponse> {
		val response = drinkingSessionService.create(userId, request)
		return ResponseEntity.created(URI.create("/api/drinking-sessions/${response.id}")).body(response)
	}

	@Operation(summary = "내 술자리 기록 목록 조회")
	@GetMapping
	fun getAll(
		@Parameter(description = "로그인 구현 전 사용할 사용자 식별자")
		@RequestHeader("X-User-Id") userId: Long,
	): List<DrinkingSessionResponse> = drinkingSessionService.getAll(userId)

	@Operation(summary = "술자리 기록 상세 조회")
	@GetMapping("/{sessionId}")
	fun get(
		@Parameter(description = "로그인 구현 전 사용할 사용자 식별자")
		@RequestHeader("X-User-Id") userId: Long,
		@PathVariable sessionId: Long,
	): DrinkingSessionResponse = drinkingSessionService.get(userId, sessionId)
}
