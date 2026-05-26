package com.eumjurok.backend.config

import io.swagger.v3.oas.models.OpenAPI
import io.swagger.v3.oas.models.info.Info
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration

/**
 * Swagger UI에 노출될 API 문서의 기본 메타데이터를 정의한다.
 *
 * 실제 API 컨트롤러가 추가되면 springdoc-openapi가 요청/응답 스키마를 자동으로 수집한다.
 */
@Configuration
class OpenApiConfig {

	@Bean
	fun eumjurokOpenApi(): OpenAPI =
		OpenAPI()
			.info(
				Info()
					.title("음주록 API")
					.description("친구와 술자리 기억을 기록하는 음주록 백엔드 API")
					.version("v1"),
			)
}
