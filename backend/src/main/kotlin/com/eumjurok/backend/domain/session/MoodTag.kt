package com.eumjurok.backend.domain.session

import com.eumjurok.backend.domain.common.BaseTimeEntity
import com.eumjurok.backend.domain.user.User
import jakarta.persistence.Column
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
 * 술자리 분위기를 빠르게 표현하는 태그다.
 *
 * 해시태그가 자유 입력이라면, 분위기 태그는 사용자가 자주 쓰는 감정/상황 분류에 가깝다.
 */
@Entity
@Table(
	name = "mood_tags",
	uniqueConstraints = [
		UniqueConstraint(name = "uk_mood_tags_owner_name", columnNames = ["owner_id", "name"]),
	],
)
class MoodTag(
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "owner_id", nullable = false)
	var owner: User,

	@Column(nullable = false, length = 40)
	var name: String,
) : BaseTimeEntity() {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	var id: Long? = null
		protected set
}
