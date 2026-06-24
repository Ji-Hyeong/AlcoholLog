package com.eumjurok.backend.domain.session.repository

import com.eumjurok.backend.domain.session.DrinkingSession
import org.springframework.data.jpa.repository.JpaRepository

/**
 * 사용자별 술자리 기록 목록과 상세 조회를 담당한다.
 */
interface DrinkingSessionRepository : JpaRepository<DrinkingSession, Long> {
	fun findAllByOwnerIdOrderBySessionDateDescIdDesc(ownerId: Long): List<DrinkingSession>

	fun findByIdAndOwnerId(id: Long, ownerId: Long): DrinkingSession?
}
