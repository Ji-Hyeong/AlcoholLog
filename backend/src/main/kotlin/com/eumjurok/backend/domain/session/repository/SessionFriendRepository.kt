package com.eumjurok.backend.domain.session.repository

import com.eumjurok.backend.domain.session.SessionFriend
import org.springframework.data.jpa.repository.JpaRepository

/**
 * 술자리 기록과 친구의 연결 관계를 저장하고 조회한다.
 */
interface SessionFriendRepository : JpaRepository<SessionFriend, Long> {
	fun findAllBySessionId(sessionId: Long): List<SessionFriend>
}
