package com.eumjurok.backend.domain.session

import com.eumjurok.backend.domain.common.BaseTimeEntity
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
 * 술자리 기록과 해시태그의 다대다 관계를 표현한다.
 */
@Entity
@Table(
	name = "session_hashtags",
	uniqueConstraints = [
		UniqueConstraint(name = "uk_session_hashtags_session_hashtag", columnNames = ["session_id", "hashtag_id"]),
	],
)
class SessionHashtag(
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "session_id", nullable = false)
	var session: DrinkingSession,

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "hashtag_id", nullable = false)
	var hashtag: Hashtag,
) : BaseTimeEntity() {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	var id: Long? = null
		protected set
}
