# API Contract Draft

## Create Drinking Session

`POST /api/drinking-sessions`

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
  "nextConversation": "다음에는 제주도 여행 날짜를 다시 정하기로 했다."
}
```

## Create Friend During Session Draft

기록 작성 중 새 친구를 바로 추가해야 하므로, 프론트엔드는 먼저 친구 생성 API를 호출한 뒤 반환된 `friendId`를 현재 작성 중인 기록에 포함합니다.

`POST /api/friends`

```json
{
  "name": "상준",
  "relationship": "FRIEND"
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
  "createdAt": "2026-05-26T22:10:00+09:00",
  "updatedAt": "2026-05-26T22:10:00+09:00"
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
- `friendIds`: 최소 1명 권장, MVP에서는 0명도 임시 저장 허용 가능
- `memo`: 최대 2000자
