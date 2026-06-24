package com.eumjurok.backend.domain.session.repository

import com.eumjurok.backend.domain.session.SessionHashtag
import org.springframework.data.jpa.repository.JpaRepository

/**
 * 술자리 기록과 해시태그 연결 관계를 관리한다.
 */
interface SessionHashtagRepository : JpaRepository<SessionHashtag, Long> {
	fun findAllBySessionId(sessionId: Long): List<SessionHashtag>
}
