# React Native Plan

## 추천 시작점

React Native 경험이 없다면 Expo로 시작합니다.

추천 이유:

- iOS와 Android 실행 환경을 빠르게 구성할 수 있습니다.
- 앱 라우팅, 폰트, 이미지, 빌드 흐름을 낮은 비용으로 시작할 수 있습니다.
- 초기 포트폴리오에서는 네이티브 모듈보다 제품 완성도와 API 연동이 더 중요합니다.

## 기술 선택

- Expo
- TypeScript
- Expo Router
- TanStack Query
- React Hook Form
- Zod
- Zustand 또는 Context API

## 화면 구조

```text
app/
  (tabs)/
    index.tsx
    search.tsx
    friends.tsx
    my.tsx
  sessions/
    new.tsx
    [id].tsx
    [id]/edit.tsx
  friends/
    new.tsx
    [id].tsx
    [id]/edit.tsx
```

## 구현 순서

1. [완료] Expo 프로젝트 생성
2. [완료] 라우팅 구조 생성
3. [완료] 디자인 토큰 생성
4. [완료] API 클라이언트 생성
5. [완료] 홈 목록 화면 구현
6. [완료] 친구 목록과 친구 추가 화면 구현
7. [완료] 기록 작성 폼과 인라인 친구 추가 구현
8. [완료] 상세 화면 구현
9. [예정] 검색 화면 구현
10. [진행] 오류, 빈 상태, 로딩 상태 정리

## React Native 학습 범위

MVP에 필요한 내용만 먼저 학습합니다.

- `View`, `Text`, `Pressable`, `ScrollView`, `TextInput`
- Expo Router 기반 화면 이동
- 상태와 서버 데이터 분리
- 폼 검증
- iOS/Android safe area 처리
- 키보드가 입력 폼을 가리지 않도록 처리
- 이미지 선택과 미리보기
- 칩 형태의 친구, 태그 선택 UI

## 구현 원칙

- 처음부터 완벽한 컴포넌트 라이브러리를 만들지 않습니다.
- 화면이 3개 이상에서 반복될 때만 공통 컴포넌트로 추출합니다.
- API 응답 타입은 백엔드 계약 문서와 맞춥니다.
- 서버 상태는 TanStack Query로 관리하고, 작성 중인 폼 상태는 React Hook Form으로 관리합니다.
