package com.eumjurok.backend.domain.user.repository

import com.eumjurok.backend.domain.user.User
import org.springframework.data.jpa.repository.JpaRepository

/**
 * 사용자 계정의 기본 영속성 작업을 제공한다.
 */
interface UserRepository : JpaRepository<User, Long> {
	fun existsByEmail(email: String): Boolean
}
