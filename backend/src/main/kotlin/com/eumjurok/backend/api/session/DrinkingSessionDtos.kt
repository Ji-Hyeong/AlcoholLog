package com.eumjurok.backend.api.session

import com.eumjurok.backend.domain.friend.RelationshipType
import com.eumjurok.backend.domain.session.TimeSlot
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size
import java.time.LocalDate
import java.time.Instant

@Schema(description = "술자리 기록 생성 요청")
data class CreateDrinkingSessionRequest(
	@field:NotBlank
	@field:Size(max = 60)
	@field:Schema(example = "상준 생일 전야")
	val title: String,

	@field:NotBlank
	@field:Size(max = 120)
	@field:Schema(example = "상준 생일을 미리 축하한 날")
	val purpose: String,

	@field:Schema(example = "2026-06-24")
	val sessionDate: LocalDate,

	@field:Schema(example = "NIGHT")
	val timeSlot: TimeSlot,

	@field:Size(max = 100)
	@field:Schema(example = "합정 작은 포차")
	val placeName: String? = null,

	@field:Size(min = 1, max = 20)
	@field:Schema(example = "[1, 2]")
	val friendIds: List<Long>,

	@field:Size(max = 50)
	@field:Schema(example = "소주")
	val mainDrink: String? = null,

	@field:Size(max = 10)
	@field:Schema(example = "[\"생일\", \"오랜만\"]")
	val hashtags: List<String> = emptyList(),

	@field:Size(max = 10)
	@field:Schema(example = "[\"편한\", \"시끄러운\"]")
	val moodTags: List<String> = emptyList(),

	@field:Size(max = 2_000)
	val memo: String? = null,

	@field:Size(max = 2_000)
	val nextConversation: String? = null,

	@field:Size(max = 500)
	@field:Schema(example = "https://cdn.example.com/sessions/1.jpg")
	val imageUrl: String? = null,
)

@Schema(description = "술자리 기록에 포함된 친구")
data class SessionFriendResponse(
	val id: Long,
	val name: String,
	val relationship: RelationshipType,
)

@Schema(description = "술자리 기록 응답")
data class DrinkingSessionResponse(
	val id: Long,
	val title: String,
	val purpose: String,
	val sessionDate: LocalDate,
	val timeSlot: TimeSlot,
	val placeName: String?,
	val friends: List<SessionFriendResponse>,
	val mainDrink: String?,
	val hashtags: List<String>,
	val moodTags: List<String>,
	val memo: String?,
	val nextConversation: String?,
	val imageUrls: List<String>,
	val createdAt: Instant?,
	val updatedAt: Instant?,
)
