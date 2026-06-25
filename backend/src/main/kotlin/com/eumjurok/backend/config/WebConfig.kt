package com.eumjurok.backend.config

import org.springframework.context.annotation.Configuration
import org.springframework.web.servlet.config.annotation.CorsRegistry
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer

/**
 * Expo 웹 개발 서버가 로컬 백엔드 API를 호출할 수 있도록 개발 origin만 허용한다.
 *
 * 운영 배포에서는 실제 앱 도메인으로 허용 목록을 교체해야 한다.
 */
@Configuration
class WebConfig : WebMvcConfigurer {

	override fun addCorsMappings(registry: CorsRegistry) {
		registry.addMapping("/api/**")
			.allowedOrigins(
				"http://localhost:8081",
				"http://127.0.0.1:8081",
				"http://localhost:19006",
				"http://127.0.0.1:19006",
			)
			.allowedMethods("GET", "POST", "PATCH", "DELETE", "OPTIONS")
			.allowedHeaders("Content-Type", "X-User-Id")
	}
}
