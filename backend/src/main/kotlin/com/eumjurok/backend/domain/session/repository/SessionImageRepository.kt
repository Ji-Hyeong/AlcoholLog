package com.eumjurok.backend.domain.session.repository

import com.eumjurok.backend.domain.session.SessionImage
import org.springframework.data.jpa.repository.JpaRepository

/**
 * 술자리 기록에 첨부된 이미지 메타데이터를 관리한다.
 */
interface SessionImageRepository : JpaRepository<SessionImage, Long> {
	fun findAllBySessionIdOrderBySortOrderAsc(sessionId: Long): List<SessionImage>
}
