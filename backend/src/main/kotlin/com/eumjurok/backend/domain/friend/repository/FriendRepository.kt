package com.eumjurok.backend.domain.friend.repository

import com.eumjurok.backend.domain.friend.Friend
import com.eumjurok.backend.domain.friend.RelationshipType
import org.springframework.data.jpa.repository.JpaRepository

/**
 * 사용자 소유 친구 목록과 기록 생성에 필요한 친구 조회를 담당한다.
 */
interface FriendRepository : JpaRepository<Friend, Long> {
	fun existsByOwnerIdAndNameAndRelationship(
		ownerId: Long,
		name: String,
		relationship: RelationshipType,
	): Boolean

	fun findAllByOwnerIdOrderByLastIncludedAtDescNameAsc(ownerId: Long): List<Friend>

	fun findAllByOwnerIdAndIdIn(ownerId: Long, ids: Collection<Long>): List<Friend>
}
