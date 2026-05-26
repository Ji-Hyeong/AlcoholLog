package com.eumjurok.backend.domain.session

import com.eumjurok.backend.domain.common.BaseTimeEntity
import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.FetchType
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.JoinColumn
import jakarta.persistence.ManyToOne
import jakarta.persistence.Table

/**
 * 술자리 기록에 첨부된 이미지 메타데이터다.
 *
 * MVP에서는 이미지 1장을 목표로 하지만, 여러 장 확장에 대비해 별도 엔티티로 분리한다.
 */
@Entity
@Table(name = "session_images")
class SessionImage(
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "session_id", nullable = false)
	var session: DrinkingSession,

	@Column(nullable = false, length = 500)
	var imageUrl: String,

	@Column(length = 255)
	var originalFileName: String? = null,

	@Column(length = 100)
	var contentType: String? = null,

	@Column
	var sizeBytes: Long? = null,

	@Column(nullable = false)
	var sortOrder: Int = 0,
) : BaseTimeEntity() {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	var id: Long? = null
		protected set
}
