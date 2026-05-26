# Backend Domain Model

## 기술 스택

- Kotlin
- Spring Boot
- PostgreSQL
- JPA 또는 jOOQ 중 선택
- Flyway
- Kotest 또는 JUnit 5

초기에는 Spring Boot, JPA, Flyway 조합을 추천합니다. 포트폴리오에서 설명하기 쉽고 React Native 앱과 REST API로 연결하기도 단순합니다.

## 주요 도메인

### User

사용자 계정입니다. MVP 초반에는 단일 사용자 로컬 개발을 허용하고, 이후 인증을 추가합니다.

주요 필드:

- `id`
- `email`
- `nickname`
- `createdAt`
- `updatedAt`

### DrinkingSession

하나의 술자리 기록입니다.

주요 필드:

- `id`
- `ownerId`
- `title`
- `purpose`
- `sessionDate`
- `timeSlot`
- `placeName`
- `memo`
- `mainDrink`
- `createdAt`
- `updatedAt`

### Friend

사용자가 술자리 기록에 반복해서 포함시키는 친구입니다. 연락처 앱과 동기화하지 않고 앱 내부 이름으로 시작합니다.

주요 필드:

- `id`
- `ownerId`
- `name`
- `relationship`
- `lastIncludedAt`
- `includedCount`
- `createdAt`
- `updatedAt`

### SessionFriend

술자리와 친구의 연결입니다.

주요 필드:

- `sessionId`
- `friendId`

### MoodTag

술자리 분위기 태그입니다.

주요 필드:

- `id`
- `name`

### SessionMoodTag

술자리와 분위기 태그의 연결입니다.

주요 필드:

- `sessionId`
- `moodTagId`

### SessionImage

술자리 기록에 첨부된 이미지 메타데이터입니다.

주요 필드:

- `id`
- `sessionId`
- `imageUrl`
- `originalFileName`
- `contentType`
- `sizeBytes`
- `sortOrder`

## API 초안

### Drinking Sessions

- `POST /api/drinking-sessions`
- `GET /api/drinking-sessions`
- `GET /api/drinking-sessions/{sessionId}`
- `PATCH /api/drinking-sessions/{sessionId}`
- `DELETE /api/drinking-sessions/{sessionId}`

### Search

- `GET /api/drinking-sessions/search?keyword=&friendId=&from=&to=`

### Friends

- `POST /api/friends`
- `GET /api/friends`
- `GET /api/friends/recent`
- `GET /api/friends/frequent`
- `PATCH /api/friends/{friendId}`
- `DELETE /api/friends/{friendId}`

## 설계 포인트

- 술자리 기록과 친구는 분리합니다.
- 같은 친구가 여러 술자리에 반복 등장하므로 이름 문자열 배열로 저장하지 않습니다.
- 기록 생성 중 새 친구를 만들고 즉시 현재 기록에 연결할 수 있어야 합니다.
- 최근 친구와 자주 만나는 친구를 빠르게 보여주기 위해 `lastIncludedAt`, `includedCount`를 관리합니다.
- 검색 요구가 있으므로 날짜, 친구, 키워드 조건을 API 계약에서 초기에 드러냅니다.
- 시간은 정밀한 시각보다 `timeSlot` enum을 우선 사용합니다.
- 이미지는 MVP에서 1장만 받더라도 여러 장 확장 가능성을 위해 `SessionImage`로 분리합니다.
