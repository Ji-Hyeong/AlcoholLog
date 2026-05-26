package com.eumjurok.backend.domain.session

import com.eumjurok.backend.domain.common.BaseTimeEntity
import com.eumjurok.backend.domain.friend.Friend
import jakarta.persistence.Entity
import jakarta.persistence.FetchType
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.JoinColumn
import jakarta.persistence.ManyToOne
import jakarta.persistence.Table
import jakarta.persistence.UniqueConstraint

/**
 * 술자리 기록과 친구의 다대다 관계를 풀어낸 연결 엔티티다.
 *
 * 추후 친구별 권한이나 초대 상태를 추가해야 할 경우 이 엔티티에 필드를 확장한다.
 */
@Entity
@Table(
	name = "session_friends",
	uniqueConstraints = [
		UniqueConstraint(name = "uk_session_friends_session_friend", columnNames = ["session_id", "friend_id"]),
	],
)
class SessionFriend(
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "session_id", nullable = false)
	var session: DrinkingSession,

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "friend_id", nullable = false)
	var friend: Friend,
) : BaseTimeEntity() {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	var id: Long? = null
		protected set
}
