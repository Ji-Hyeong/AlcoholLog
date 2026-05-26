package com.eumjurok.backend.domain.session

/**
 * 술자리의 대략적인 시간대를 표현한다.
 *
 * 음주록은 정확한 시각 입력보다 빠른 기록을 우선하므로, MVP에서는 시간 구간만 저장한다.
 */
enum class TimeSlot {
	AFTERNOON,
	EVENING,
	NIGHT,
	DAWN,
}
