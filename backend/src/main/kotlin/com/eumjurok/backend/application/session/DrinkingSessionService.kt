package com.eumjurok.backend.application.session

import com.eumjurok.backend.api.common.InvalidRequestException
import com.eumjurok.backend.api.common.ResourceNotFoundException
import com.eumjurok.backend.api.session.CreateDrinkingSessionRequest
import com.eumjurok.backend.api.session.DrinkingSessionResponse
import com.eumjurok.backend.api.session.SessionFriendResponse
import com.eumjurok.backend.application.user.UserService
import com.eumjurok.backend.domain.friend.Friend
import com.eumjurok.backend.domain.friend.repository.FriendRepository
import com.eumjurok.backend.domain.session.DrinkingSession
import com.eumjurok.backend.domain.session.Hashtag
import com.eumjurok.backend.domain.session.MoodTag
import com.eumjurok.backend.domain.session.SessionFriend
import com.eumjurok.backend.domain.session.SessionHashtag
import com.eumjurok.backend.domain.session.SessionImage
import com.eumjurok.backend.domain.session.SessionMoodTag
import com.eumjurok.backend.domain.session.repository.DrinkingSessionRepository
import com.eumjurok.backend.domain.session.repository.HashtagRepository
import com.eumjurok.backend.domain.session.repository.MoodTagRepository
import com.eumjurok.backend.domain.session.repository.SessionFriendRepository
import com.eumjurok.backend.domain.session.repository.SessionHashtagRepository
import com.eumjurok.backend.domain.session.repository.SessionImageRepository
import com.eumjurok.backend.domain.session.repository.SessionMoodTagRepository
import com.eumjurok.backend.domain.user.User
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.Instant

/**
 * 술자리와 친구, 태그, 이미지 메타데이터를 하나의 트랜잭션으로 저장한다.
 */
@Service
class DrinkingSessionService(
	private val userService: UserService,
	private val friendRepository: FriendRepository,
	private val drinkingSessionRepository: DrinkingSessionRepository,
	private val sessionFriendRepository: SessionFriendRepository,
	private val hashtagRepository: HashtagRepository,
	private val sessionHashtagRepository: SessionHashtagRepository,
	private val moodTagRepository: MoodTagRepository,
	private val sessionMoodTagRepository: SessionMoodTagRepository,
	private val sessionImageRepository: SessionImageRepository,
) {

	@Transactional
	fun create(ownerId: Long, request: CreateDrinkingSessionRequest): DrinkingSessionResponse {
		val owner = userService.findUser(ownerId)
		val friends = findOwnedFriends(ownerId, request.friendIds)
		val session = drinkingSessionRepository.save(
			DrinkingSession(
				owner = owner,
				title = request.title.trim(),
				purpose = request.purpose.trim(),
				sessionDate = request.sessionDate,
				timeSlot = request.timeSlot,
				placeName = request.placeName?.trim()?.takeIf(String::isNotEmpty),
				mainDrink = request.mainDrink?.trim()?.takeIf(String::isNotEmpty),
				memo = request.memo?.trim()?.takeIf(String::isNotEmpty),
				nextConversation = request.nextConversation?.trim()?.takeIf(String::isNotEmpty),
			),
		)

		val includedAt = Instant.now()
		sessionFriendRepository.saveAll(
			friends.map { friend ->
				friend.markIncluded(includedAt)
				SessionFriend(session = session, friend = friend)
			},
		)

		val hashtags = createOrFindHashtags(ownerId, owner, normalizeTags(request.hashtags))
		sessionHashtagRepository.saveAll(
			hashtags.map { hashtag -> SessionHashtag(session = session, hashtag = hashtag) },
		)

		val moodTags = createOrFindMoodTags(ownerId, owner, normalizeTags(request.moodTags))
		sessionMoodTagRepository.saveAll(
			moodTags.map { moodTag -> SessionMoodTag(session = session, moodTag = moodTag) },
		)

		request.imageUrl
			?.trim()
			?.takeIf(String::isNotEmpty)
			?.let { imageUrl ->
				sessionImageRepository.save(
					SessionImage(
						session = session,
						imageUrl = imageUrl,
					),
				)
			}

		return buildResponse(session)
	}

	@Transactional(readOnly = true)
	fun getAll(ownerId: Long): List<DrinkingSessionResponse> {
		userService.findUser(ownerId)
		return drinkingSessionRepository.findAllByOwnerIdOrderBySessionDateDescIdDesc(ownerId)
			.map(::buildResponse)
	}

	@Transactional(readOnly = true)
	fun get(ownerId: Long, sessionId: Long): DrinkingSessionResponse {
		val session = drinkingSessionRepository.findByIdAndOwnerId(sessionId, ownerId)
			?: throw ResourceNotFoundException("DRINKING_SESSION_NOT_FOUND", "술자리 기록을 찾을 수 없습니다.")

		return buildResponse(session)
	}

	private fun findOwnedFriends(ownerId: Long, friendIds: List<Long>): List<Friend> {
		val distinctIds = friendIds.distinct()
		val friends = friendRepository.findAllByOwnerIdAndIdIn(ownerId, distinctIds)
		if (friends.size != distinctIds.size) {
			throw InvalidRequestException(
				code = "INVALID_FRIEND",
				message = "존재하지 않거나 다른 사용자의 친구가 포함되어 있습니다.",
			)
		}
		return friends
	}

	private fun createOrFindHashtags(ownerId: Long, owner: User, names: List<String>): List<Hashtag> {
		if (names.isEmpty()) return emptyList()

		val existing = hashtagRepository.findAllByOwnerIdAndNameIn(ownerId, names)
			.associateBy { it.name.lowercase() }
		val created = names
			.filterNot { existing.containsKey(it.lowercase()) }
			.map { name -> Hashtag(owner = owner, name = name) }
			.let(hashtagRepository::saveAll)
			.associateBy { it.name.lowercase() }

		return names.map { name -> existing[name.lowercase()] ?: requireNotNull(created[name.lowercase()]) }
	}

	private fun createOrFindMoodTags(ownerId: Long, owner: User, names: List<String>): List<MoodTag> {
		if (names.isEmpty()) return emptyList()

		val existing = moodTagRepository.findAllByOwnerIdAndNameIn(ownerId, names)
			.associateBy { it.name.lowercase() }
		val created = names
			.filterNot { existing.containsKey(it.lowercase()) }
			.map { name -> MoodTag(owner = owner, name = name) }
			.let(moodTagRepository::saveAll)
			.associateBy { it.name.lowercase() }

		return names.map { name -> existing[name.lowercase()] ?: requireNotNull(created[name.lowercase()]) }
	}

	private fun normalizeTags(tags: List<String>): List<String> =
		tags.asSequence()
			.map { it.trim().removePrefix("#") }
			.filter(String::isNotEmpty)
			.distinctBy(String::lowercase)
			.toList()

	private fun buildResponse(session: DrinkingSession): DrinkingSessionResponse {
		val sessionId = requireNotNull(session.id)
		val friends = sessionFriendRepository.findAllBySessionId(sessionId)
			.map { relation ->
				SessionFriendResponse(
					id = requireNotNull(relation.friend.id),
					name = relation.friend.name,
					relationship = relation.friend.relationship,
				)
			}
		val hashtags = sessionHashtagRepository.findAllBySessionId(sessionId)
			.map { it.hashtag.name }
		val moodTags = sessionMoodTagRepository.findAllBySessionId(sessionId)
			.map { it.moodTag.name }
		val imageUrls = sessionImageRepository.findAllBySessionIdOrderBySortOrderAsc(sessionId)
			.map(SessionImage::imageUrl)

		return DrinkingSessionResponse(
			id = sessionId,
			title = session.title,
			purpose = session.purpose,
			sessionDate = session.sessionDate,
			timeSlot = session.timeSlot,
			placeName = session.placeName,
			friends = friends,
			mainDrink = session.mainDrink,
			hashtags = hashtags,
			moodTags = moodTags,
			memo = session.memo,
			nextConversation = session.nextConversation,
			imageUrls = imageUrls,
			createdAt = session.createdAt,
			updatedAt = session.updatedAt,
		)
	}
}
