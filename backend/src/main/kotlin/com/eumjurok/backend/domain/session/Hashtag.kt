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
 * 사용자가 술자리 성격을 자유롭게 분류하기 위해 붙이는 태그다.
 *
 * 같은 사용자의 같은 태그는 하나만 유지하고, 기록과의 연결은 SessionHashtag가 담당한다.
 */
@Entity
@Table(
	name = "hashtags",
	uniqueConstraints = [
		UniqueConstraint(name = "uk_hashtags_owner_name", columnNames = ["owner_id", "name"]),
	],
)
class Hashtag(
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
