package com.eumjurok.backend.api.friend

import com.eumjurok.backend.application.friend.FriendService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.Parameter
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestHeader
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import java.net.URI

@Tag(name = "Friends", description = "사용자 소유 친구 관리 API")
@RestController
@RequestMapping("/api/friends")
class FriendController(
	private val friendService: FriendService,
) {

	@Operation(summary = "친구 생성")
	@PostMapping
	fun create(
		@Parameter(description = "로그인 구현 전 사용할 사용자 식별자")
		@RequestHeader("X-User-Id") userId: Long,
		@Valid @RequestBody request: CreateFriendRequest,
	): ResponseEntity<FriendResponse> {
		val response = friendService.create(userId, request)
		return ResponseEntity.created(URI.create("/api/friends/${response.id}")).body(response)
	}

	@Operation(summary = "내 친구 목록 조회", description = "최근 술자리에 포함된 친구가 먼저 노출됩니다.")
	@GetMapping
	fun getAll(
		@Parameter(description = "로그인 구현 전 사용할 사용자 식별자")
		@RequestHeader("X-User-Id") userId: Long,
	): List<FriendResponse> = friendService.getAll(userId)
}
