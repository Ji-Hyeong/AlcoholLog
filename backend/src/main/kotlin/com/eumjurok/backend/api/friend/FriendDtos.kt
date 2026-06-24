package com.eumjurok.backend.api.friend

import com.eumjurok.backend.domain.friend.RelationshipType
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size
import java.time.Instant

@Schema(description = "친구 생성 요청")
data class CreateFriendRequest(
	@field:NotBlank
	@field:Size(max = 50)
	@field:Schema(example = "상준")
	val name: String,

	@field:Schema(example = "FRIEND")
	val relationship: RelationshipType,
)

@Schema(description = "친구 응답")
data class FriendResponse(
	val id: Long,
	val name: String,
	val relationship: RelationshipType,
	val lastIncludedAt: Instant?,
	val includedCount: Long,
	val createdAt: Instant?,
)
