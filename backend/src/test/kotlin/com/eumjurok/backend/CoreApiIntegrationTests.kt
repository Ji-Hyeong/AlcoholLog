package com.eumjurok.backend

import com.fasterxml.jackson.databind.ObjectMapper
import org.junit.jupiter.api.Test
import org.hamcrest.Matchers.containsString
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.http.MediaType
import org.springframework.test.context.ActiveProfiles
import org.springframework.test.web.servlet.MockMvc
import org.springframework.test.web.servlet.get
import org.springframework.test.web.servlet.post

/**
 * Swagger에 노출되는 핵심 API가 실제 사용자 흐름으로 연결되는지 검증한다.
 */
@ActiveProfiles("test")
@AutoConfigureMockMvc
@SpringBootTest
class CoreApiIntegrationTests(
	@Autowired private val mockMvc: MockMvc,
	@Autowired private val objectMapper: ObjectMapper,
) {

	@Test
	fun `OpenAPI 문서에 핵심 API 경로가 노출된다`() {
		mockMvc.get("/v3/api-docs")
			.andExpect {
				status { isOk() }
				content { string(containsString("/api/friends")) }
				content { string(containsString("/api/drinking-sessions")) }
			}
	}

	@Test
	fun `사용자와 친구를 만든 뒤 술자리 기록에 포함할 수 있다`() {
		val userId = createUser()
		val friendId = createFriend(userId)

		val sessionResult = mockMvc.post("/api/drinking-sessions") {
			header("X-User-Id", userId)
			contentType = MediaType.APPLICATION_JSON
			content = """
				{
				  "title": "상준 생일 전야",
				  "purpose": "생일을 미리 축하한 날",
				  "sessionDate": "2026-06-24",
				  "timeSlot": "NIGHT",
				  "placeName": "합정 작은 포차",
				  "friendIds": [$friendId],
				  "mainDrink": "소주",
				  "hashtags": ["생일", "#오랜만"],
				  "moodTags": ["편한"],
				  "memo": "여행 이야기를 다시 했다.",
				  "nextConversation": "다음 여행 날짜를 정하기로 했다.",
				  "imageUrl": "https://cdn.example.com/session.jpg"
				}
			""".trimIndent()
		}
			.andExpect {
				status { isCreated() }
				jsonPath("$.title") { value("상준 생일 전야") }
				jsonPath("$.friends[0].id") { value(friendId) }
				jsonPath("$.hashtags[0]") { value("생일") }
				jsonPath("$.hashtags[1]") { value("오랜만") }
				jsonPath("$.imageUrls[0]") { value("https://cdn.example.com/session.jpg") }
			}
			.andReturn()

		val sessionId = objectMapper.readTree(sessionResult.response.contentAsString)["id"].asLong()

		mockMvc.get("/api/drinking-sessions/$sessionId") {
			header("X-User-Id", userId)
		}
			.andExpect {
				status { isOk() }
				jsonPath("$.id") { value(sessionId) }
				jsonPath("$.friends[0].name") { value("상준") }
			}

		mockMvc.get("/api/friends") {
			header("X-User-Id", userId)
		}
			.andExpect {
				status { isOk() }
				jsonPath("$[0].includedCount") { value(1) }
			}
	}

	private fun createUser(): Long {
		val result = mockMvc.post("/api/users") {
			contentType = MediaType.APPLICATION_JSON
			content = """
				{
				  "email": "core-api-test@example.com",
				  "nickname": "테스터"
				}
			""".trimIndent()
		}
			.andExpect {
				status { isCreated() }
			}
			.andReturn()

		return objectMapper.readTree(result.response.contentAsString)["id"].asLong()
	}

	private fun createFriend(userId: Long): Long {
		val result = mockMvc.post("/api/friends") {
			header("X-User-Id", userId)
			contentType = MediaType.APPLICATION_JSON
			content = """
				{
				  "name": "상준",
				  "relationship": "FRIEND"
				}
			""".trimIndent()
		}
			.andExpect {
				status { isCreated() }
			}
			.andReturn()

		return objectMapper.readTree(result.response.contentAsString)["id"].asLong()
	}
}
