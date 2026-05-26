package com.eumjurok.backend.domain.common

import jakarta.persistence.Column
import jakarta.persistence.EntityListeners
import jakarta.persistence.MappedSuperclass
import org.springframework.data.annotation.CreatedDate
import org.springframework.data.annotation.LastModifiedDate
import org.springframework.data.jpa.domain.support.AuditingEntityListener
import java.time.OffsetDateTime

/**
 * 모든 영속 엔티티가 공통으로 사용하는 생성/수정 시각을 관리한다.
 *
 * JPA Auditing으로 값이 채워지므로 각 도메인 엔티티는 시간 필드를 직접 갱신하지 않는다.
 */
@MappedSuperclass
@EntityListeners(AuditingEntityListener::class)
abstract class BaseTimeEntity {

	@CreatedDate
	@Column(nullable = false, updatable = false)
	var createdAt: OffsetDateTime? = null
		protected set

	@LastModifiedDate
	@Column(nullable = false)
	var updatedAt: OffsetDateTime? = null
		protected set
}
