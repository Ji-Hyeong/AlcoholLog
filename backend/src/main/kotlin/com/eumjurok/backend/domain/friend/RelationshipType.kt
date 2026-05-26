package com.eumjurok.backend.domain.friend

/**
 * 사용자가 친구를 어떤 관계로 기억하는지 표현한다.
 *
 * 관계 값은 검색과 목록 그룹핑에 쓰이며, 실제 연락처 권한이나 소셜 관계를 의미하지 않는다.
 */
enum class RelationshipType {
	FRIEND,
	FAMILY,
	COWORKER,
	PARTNER,
	ACQUAINTANCE,
	OTHER,
}
