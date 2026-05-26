# Design System Draft

## 디자인 방향

음주록은 화려한 음주 앱이 아니라 개인 기억 보관함에 가까운 앱입니다. 시각 방향은 따뜻하지만 과하게 감성적이지 않게 잡습니다.

## 컬러

단일 보라색 계열이나 다크 모드 중심 팔레트는 피합니다.

```text
Ink:        #23201D
Paper:      #F8F3EA
Surface:    #FFFDF8
Line:       #E6D9C8
Primary:    #B2482D
PrimaryDark:#873522
Accent:     #2F6F6A
Gold:       #C89A3C
Muted:      #7C7268
Danger:     #B42318
```

사용 의도:

- `Ink`: 본문과 주요 제목
- `Paper`: 앱 배경
- `Surface`: 목록 카드와 입력 표면
- `Primary`: 주요 액션
- `Accent`: 친구 선택, 검색 필터 강조
- `Gold`: 태그나 기록의 작은 포인트

## 타이포그래피

React Native 초기 구현에서는 시스템 폰트를 사용하되, Expo 폰트 적용 시 다음 방향을 우선합니다.

- 제목: `Pretendard` SemiBold
- 본문: `Pretendard` Regular
- 숫자와 날짜: `Pretendard` Medium

크기:

- Screen Title: 28
- Section Title: 18
- Body: 16
- Meta: 13
- Button: 16

## 형태

- 카드 반경: 8
- 입력 반경: 8
- 칩 반경: 999
- 화면 좌우 여백: 20
- 섹션 간격: 28
- 리스트 아이템 간격: 12

## 컴포넌트

### Primary Button

용도:

- 저장
- 로그인
- 첫 기록 생성

상태:

- 기본
- 비활성
- 로딩

### Icon Button

용도:

- 이미지 삭제
- 친구 칩 제거
- 뒤로가기
- 수정

아이콘은 React Native 구현 시 `lucide-react-native`를 우선 사용합니다.

### Friend Chip

용도:

- 친구 선택
- 선택된 친구 표시
- 검색 결과 선택

상태:

- 기본
- 선택됨
- 제거 가능

### Tag Chip

용도:

- 해시태그 표시
- 해시태그 필터

### Session Card

용도:

- 홈 최근 기록
- 검색 결과
- 친구 상세의 기록 목록

정보:

- 모임 이유
- 날짜와 시간대
- 친구
- 장소
- 해시태그
- 대표 이미지

### Empty State

빈 상태는 짧은 문구와 하나의 액션만 사용합니다.

예시:

- `아직 남긴 술자리가 없어요.`
- `자주 만나는 친구를 먼저 추가해보세요.`

## 모션

MVP에서는 복잡한 애니메이션을 넣지 않습니다.

- 화면 진입: 기본 네이티브 전환
- 친구 칩 추가: 짧은 scale 또는 opacity 변화
- 저장 완료: 상세 화면으로 즉시 이동

## 접근성

- 터치 영역은 최소 44px 이상입니다.
- 색상만으로 선택 상태를 표현하지 않습니다.
- 이미지 삭제, 친구 제거 같은 아이콘 버튼에는 접근성 라벨을 둡니다.
- 입력 오류는 필드 근처에 텍스트로 표시합니다.
