package com.eumjurok.backend.domain.session.repository

import com.eumjurok.backend.domain.session.Hashtag
import org.springframework.data.jpa.repository.JpaRepository

/**
 * 사용자별 해시태그의 중복 생성을 방지하기 위한 조회를 제공한다.
 */
interface HashtagRepository : JpaRepository<Hashtag, Long> {
	fun findAllByOwnerIdAndNameIn(ownerId: Long, names: Collection<String>): List<Hashtag>
}
