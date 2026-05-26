package com.eumjurok.backend.domain.user

import com.eumjurok.backend.domain.common.BaseTimeEntity
import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.Table
import jakarta.persistence.UniqueConstraint

/**
 * 음주록을 사용하는 계정이다.
 *
 * 모든 친구와 술자리 기록은 사용자 소유로 분리되어 개인 기록이 다른 계정과 섞이지 않는다.
 */
@Entity
@Table(
	name = "users",
	uniqueConstraints = [
		UniqueConstraint(name = "uk_users_email", columnNames = ["email"]),
	],
)
class User(
	@Column(nullable = false, length = 255)
	var email: String,

	@Column(nullable = false, length = 50)
	var nickname: String,
) : BaseTimeEntity() {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	var id: Long? = null
		protected set
}
