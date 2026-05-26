package com.eumjurok.backend.domain.session

import com.eumjurok.backend.domain.common.BaseTimeEntity
import com.eumjurok.backend.domain.user.User
import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.EnumType
import jakarta.persistence.Enumerated
import jakarta.persistence.FetchType
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.JoinColumn
import jakarta.persistence.ManyToOne
import jakarta.persistence.Table
import java.time.LocalDate

/**
 * 하나의 술자리 기록이다.
 *
 * 술의 양보다 모임 이유, 함께한 친구, 장소, 다시 꺼낼 이야기를 중심으로 저장한다.
 */
@Entity
@Table(name = "drinking_sessions")
class DrinkingSession(
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "owner_id", nullable = false)
	var owner: User,

	@Column(nullable = false, length = 60)
	var title: String,

	@Column(nullable = false, length = 120)
	var purpose: String,

	@Column(nullable = false)
	var sessionDate: LocalDate,

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 20)
	var timeSlot: TimeSlot,

	@Column(length = 100)
	var placeName: String? = null,

	@Column(length = 50)
	var mainDrink: String? = null,

	@Column(columnDefinition = "text")
	var memo: String? = null,

	@Column(columnDefinition = "text")
	var nextConversation: String? = null,
) : BaseTimeEntity() {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	var id: Long? = null
		protected set
}
