package com.eumjurok.backend.domain.session.repository

import com.eumjurok.backend.domain.session.SessionMoodTag
import org.springframework.data.jpa.repository.JpaRepository

/**
 * 술자리 기록과 분위기 태그 연결 관계를 관리한다.
 */
interface SessionMoodTagRepository : JpaRepository<SessionMoodTag, Long> {
	fun findAllBySessionId(sessionId: Long): List<SessionMoodTag>
}
