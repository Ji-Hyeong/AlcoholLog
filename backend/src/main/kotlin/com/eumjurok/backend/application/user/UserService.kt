package com.eumjurok.backend.application.user

import com.eumjurok.backend.api.common.ConflictException
import com.eumjurok.backend.api.common.ResourceNotFoundException
import com.eumjurok.backend.api.user.CreateUserRequest
import com.eumjurok.backend.api.user.UserResponse
import com.eumjurok.backend.domain.user.User
import com.eumjurok.backend.domain.user.repository.UserRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

/**
 * 로그인 구현 전 Swagger에서 핵심 API를 시험할 수 있도록 사용자 생성/조회를 제공한다.
 */
@Service
class UserService(
	private val userRepository: UserRepository,
) {

	@Transactional
	fun create(request: CreateUserRequest): UserResponse {
		val email = request.email.trim().lowercase()
		if (userRepository.existsByEmail(email)) {
			throw ConflictException("USER_EMAIL_DUPLICATED", "이미 사용 중인 이메일입니다.")
		}

		val user = userRepository.save(
			User(
				email = email,
				nickname = request.nickname.trim(),
			),
		)

		return user.toResponse()
	}

	@Transactional(readOnly = true)
	fun get(userId: Long): UserResponse = findUser(userId).toResponse()

	@Transactional(readOnly = true)
	fun findUser(userId: Long): User =
		userRepository.findById(userId).orElseThrow {
			ResourceNotFoundException("USER_NOT_FOUND", "사용자를 찾을 수 없습니다.")
		}

	private fun User.toResponse(): UserResponse =
		UserResponse(
			id = requireNotNull(id),
			email = email,
			nickname = nickname,
			createdAt = createdAt,
		)
}
