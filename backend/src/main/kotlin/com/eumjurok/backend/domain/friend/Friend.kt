package com.eumjurok.backend.domain.friend

import com.eumjurok.backend.domain.common.BaseTimeEntity
import com.eumjurok.backend.domain.user.User
import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.EnumType
import jakarta.persistence.Enumerated
import jakarta.persistence.FetchType
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.JoinColumn
import jakarta.persistence.ManyToOne
import jakarta.persistence.Table
import jakarta.persistence.UniqueConstraint
import java.time.OffsetDateTime

/**
 * 사용자가 술자리 기록에 반복해서 포함시키는 사람이다.
 *
 * 연락처 앱과 동기화하지 않고, 사용자가 기억하기 쉬운 이름과 관계만 먼저 저장한다.
 */
@Entity
@Table(
	name = "friends",
	uniqueConstraints = [
		UniqueConstraint(name = "uk_friends_owner_name_relationship", columnNames = ["owner_id", "name", "relationship"]),
	],
)
class Friend(
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "owner_id", nullable = false)
	var owner: User,

	@Column(nullable = false, length = 50)
	var name: String,

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 30)
	var relationship: RelationshipType,
) : BaseTimeEntity() {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	var id: Long? = null
		protected set

	@Column
	var lastIncludedAt: OffsetDateTime? = null
		protected set

	@Column(nullable = false)
	var includedCount: Long = 0
		protected set

	/**
	 * 기록에 포함될 때마다 빠른 선택 목록 산정에 필요한 최근성/빈도 값을 갱신한다.
	 */
	fun markIncluded(includedAt: OffsetDateTime) {
		lastIncludedAt = includedAt
		includedCount += 1
	}
}
