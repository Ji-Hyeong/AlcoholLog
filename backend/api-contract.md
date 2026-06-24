# API Contract

Swagger UI는 애플리케이션 실행 후 `http://localhost:8080/swagger-ui.html`에서 확인합니다.

로그인 구현 전까지 친구와 술자리 API는 `X-User-Id` 헤더로 사용자 소유권을 구분합니다.

## Endpoints

### Users

- `POST /api/users`
- `GET /api/users/{userId}`

### Friends

- `POST /api/friends`
- `GET /api/friends`

### Drinking Sessions

- `POST /api/drinking-sessions`
- `GET /api/drinking-sessions`
- `GET /api/drinking-sessions/{sessionId}`

## Create User

`POST /api/users`

```json
{
  "email": "ji@example.com",
  "nickname": "지형"
}
```

## Create Friend

`POST /api/friends`

Header:

```text
X-User-Id: 1
```

기록 작성 중 친구가 없다면 이 API를 먼저 호출하고, 반환된 `id`를 `friendIds`에 포함합니다.

```json
{
  "name": "상준",
  "relationship": "FRIEND"
}
```

## Create Drinking Session

`POST /api/drinking-sessions`

Header:

```text
X-User-Id: 1
```

```json
{
  "title": "상준 생일 전야",
  "purpose": "상준 생일을 미리 축하한 날",
  "sessionDate": "2026-05-26",
  "timeSlot": "NIGHT",
  "placeName": "합정 작은 포차",
  "friendIds": [1, 2, 3],
  "mainDrink": "소주",
  "hashtags": ["생일", "오랜만", "합정"],
  "moodTags": ["편한", "시끄러운", "오랜만"],
  "memo": "작년에 했던 여행 이야기를 또 꺼냈다.",
  "nextConversation": "다음에는 제주도 여행 날짜를 다시 정하기로 했다.",
  "imageUrl": "https://cdn.example.com/sessions/1.jpg"
}
```

## Drinking Session Response

```json
{
  "id": 1,
  "title": "상준 생일 전야",
  "purpose": "상준 생일을 미리 축하한 날",
  "sessionDate": "2026-05-26",
  "timeSlot": "NIGHT",
  "placeName": "합정 작은 포차",
  "friends": [
    {
      "id": 1,
      "name": "상준",
      "relationship": "FRIEND"
    }
  ],
  "mainDrink": "소주",
  "hashtags": ["생일", "오랜만", "합정"],
  "moodTags": ["편한", "시끄러운", "오랜만"],
  "memo": "작년에 했던 여행 이야기를 또 꺼냈다.",
  "nextConversation": "다음에는 제주도 여행 날짜를 다시 정하기로 했다.",
  "imageUrls": ["https://cdn.example.com/sessions/1.jpg"],
  "createdAt": "2026-05-26T13:10:00Z",
  "updatedAt": "2026-05-26T13:10:00Z"
}
```

## TimeSlot

- `AFTERNOON`
- `EVENING`
- `NIGHT`
- `DAWN`

## Error Shape

```json
{
  "code": "INVALID_FRIEND",
  "message": "존재하지 않는 친구가 포함되어 있습니다.",
  "fieldErrors": [
    {
      "field": "friendIds",
      "message": "friendId=99를 찾을 수 없습니다."
    }
  ]
}
```

## Validation Rules

- `title`: 최대 60자
- `purpose`: 최대 120자
- `sessionDate`: 미래 날짜 허용 여부는 기획 확정 후 결정
- `friendIds`: 1~20명
- `hashtags`: 최대 10개
- `moodTags`: 최대 10개
- `memo`: 최대 2000자
- `nextConversation`: 최대 2000자
- `imageUrl`: 최대 500자
