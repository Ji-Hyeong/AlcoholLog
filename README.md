# 음주록

친구·가족·지인과 함께한 술자리를 사람, 분위기와 이야기 중심으로 기록하는 모바일 앱 프로젝트입니다.

이 저장소에는 제품 문서, 화면 설계와 Kotlin/Spring Boot 백엔드가 함께 있습니다.

## 현재 구현

- 사용자, 친구 관계, 술자리, 이미지, 해시태그와 분위기 태그 도메인 모델
- PostgreSQL 초기 스키마를 만드는 Flyway 마이그레이션
- Spring Data JPA와 OpenAPI 기본 설정
- 제품 요구사항, 사용자 흐름, 화면 명세와 ERD

현재는 도메인과 DB 구조를 먼저 구현한 단계입니다. 인증, 친구 관리와 술자리 기록 API는 아직 구현하지 않았습니다.

## 저장소 구성

| 경로 | 내용 |
| --- | --- |
| `backend` | Kotlin, Spring Boot, PostgreSQL 기반 서버 |
| `po` | MVP 범위, 사용자 흐름과 기능 우선순위 |
| `designer` | 정보 구조, 화면 명세와 디자인 원칙 |
| `frontend` | React Native/Expo 구현 계획 |

## 백엔드 실행

필요한 환경은 JDK 17과 PostgreSQL입니다. 자세한 환경 변수와 실행 방법은 [backend/README.md](backend/README.md)에 정리했습니다.

```bash
cd backend
./gradlew test
./gradlew bootRun
```

## 다음 구현 범위

1. 친구 생성·조회 API
2. 술자리 기록 생성·조회 API
3. 이미지 저장소 연동
4. 인증과 접근 제어
