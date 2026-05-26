# Information Architecture

## 앱 구조

음주록의 1차 구조는 `기록`, `친구`, `검색`, `내 정보`를 중심으로 둡니다.

```text
Auth
  Login
  Sign Up

Main Tabs
  Home
  Friends
  Search
  My

Modal / Stack
  Create Session
  Session Detail
  Edit Session
  Friend Detail
  Create Friend
```

## 탭 역할

### Home

최근 술자리 기록과 빠른 기록 시작점을 제공합니다.

핵심 액션:

- 술자리 기록 생성
- 최근 기록 상세 진입
- 최근 친구 선택 후 해당 친구 기록 보기

### Friends

친구를 추가하고, 친구별 술자리 기록을 확인합니다.

핵심 액션:

- 친구 추가
- 친구 검색
- 최근 함께한 친구 확인
- 자주 만나는 친구 확인
- 친구 상세 진입

### Search

기억나는 단서로 술자리 기록을 찾습니다.

핵심 액션:

- 키워드 검색
- 친구 필터
- 해시태그 필터
- 날짜 범위 필터

### My

계정과 앱 설정을 관리합니다.

핵심 액션:

- 프로필 확인
- 로그아웃
- 데이터 백업 진입
- 앱 정보 확인

## 핵심 작성 플로우

술자리 기록 작성은 화면 이탈 없이 완료되어야 합니다.

```text
Home
  -> Create Session
    -> Select Recent/Frequent Friend
    -> Search Friend
    -> Create Friend Inline
    -> Attach Image
    -> Add Hashtags
    -> Save
  -> Session Detail
```

## 친구 선택 모델

기록 작성 화면의 친구 선택 영역은 세 가지 경로를 동시에 지원합니다.

- 최근 친구: 최근 술자리 기록에 포함된 친구
- 자주 만나는 친구: 전체 기록에서 포함 횟수가 높은 친구
- 새 친구 추가: 이름 입력 후 즉시 생성하고 현재 기록에 포함

## 데이터 탐색 모델

사용자는 다음 기준으로 기록을 다시 찾습니다.

- 친구
- 날짜
- 장소
- 해시태그
- 모임 이유
- 메모 키워드

## MVP 내비게이션 원칙

- 술자리 기록 생성은 어느 탭에서도 1번의 탭으로 시작할 수 있어야 합니다.
- 친구 추가는 Friends 탭과 기록 작성 화면 양쪽에서 가능해야 합니다.
- 기록 작성 중 친구 추가를 위해 작성 화면을 닫지 않습니다.
- 상세 화면은 수정과 삭제보다 회상 정보 확인을 먼저 보여줍니다.
