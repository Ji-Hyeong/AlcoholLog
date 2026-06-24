package com.eumjurok.backend.application.friend

import com.eumjurok.backend.api.common.ConflictException
import com.eumjurok.backend.api.friend.CreateFriendRequest
import com.eumjurok.backend.api.friend.FriendResponse
import com.eumjurok.backend.application.user.UserService
import com.eumjurok.backend.domain.friend.Friend
import com.eumjurok.backend.domain.friend.repository.FriendRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

/**
 * 사용자의 친구를 생성하고 최근 포함 순서로 조회한다.
 */
@Service
class FriendService(
	private val userService: UserService,
	private val friendRepository: FriendRepository,
) {

	@Transactional
	fun create(ownerId: Long, request: CreateFriendRequest): FriendResponse {
		val owner = userService.findUser(ownerId)
		val name = request.name.trim()

		if (friendRepository.existsByOwnerIdAndNameAndRelationship(ownerId, name, request.relationship)) {
			throw ConflictException("FRIEND_DUPLICATED", "같은 이름과 관계의 친구가 이미 존재합니다.")
		}

		return friendRepository.save(
			Friend(
				owner = owner,
				name = name,
				relationship = request.relationship,
			),
		).toResponse()
	}

	@Transactional(readOnly = true)
	fun getAll(ownerId: Long): List<FriendResponse> {
		userService.findUser(ownerId)
		return friendRepository.findAllByOwnerIdOrderByLastIncludedAtDescNameAsc(ownerId)
			.map { friend -> friend.toResponse() }
	}

	private fun Friend.toResponse(): FriendResponse =
		FriendResponse(
			id = requireNotNull(id),
			name = name,
			relationship = relationship,
			lastIncludedAt = lastIncludedAt,
			includedCount = includedCount,
			createdAt = createdAt,
		)
}
