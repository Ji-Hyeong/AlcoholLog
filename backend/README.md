# Backend

Kotlin, Spring Boot, PostgreSQL 기반 백엔드 작업을 관리합니다.

## 문서

- `domain-model.md`: 주요 도메인과 관계
- `api-contract.md`: API 요청, 응답, 오류 형태 초안
- `erd.md`: Mermaid 기반 ERD

## 프로젝트

- Spring Boot 3.5.9
- Kotlin 1.9.25
- Java 17
- Spring Data JPA
- PostgreSQL
- Flyway
- springdoc-openapi Swagger UI

## 실행

PostgreSQL을 먼저 실행합니다.

```bash
docker compose up -d
```

애플리케이션을 실행합니다.

```bash
./gradlew bootRun
```

PostgreSQL 없이 프론트엔드 화면만 빠르게 확인할 때는 메모리 DB 기반 `dev` 프로필을 사용합니다.

```bash
SPRING_PROFILES_ACTIVE=dev ./gradlew bootRun
```

기본 DB 접속 정보는 환경 변수로 바꿀 수 있습니다.

```text
DB_URL=jdbc:postgresql://localhost:5432/eumjurok
DB_USERNAME=eumjurok
DB_PASSWORD=eumjurok
```

Swagger UI는 애플리케이션 실행 후 `http://localhost:8080/swagger-ui.html`에서 확인합니다.

로그인 구현 전까지 친구와 술자리 API는 `X-User-Id` 헤더로 사용자 소유권을 구분합니다. Swagger에서 먼저 `POST /api/users`로 사용자를 생성한 뒤 반환된 `id`를 사용합니다.

## 구현 API

- `POST /api/users`
- `GET /api/users/{userId}`
- `POST /api/friends`
- `GET /api/friends`
- `POST /api/drinking-sessions`
- `GET /api/drinking-sessions`
- `GET /api/drinking-sessions/{sessionId}`

## 검증

```bash
./gradlew test
```

테스트는 PostgreSQL 없이 실행할 수 있도록 H2 기반 `test` 프로필을 사용합니다.

## 다음 작업

- Expo React Native 프로젝트를 생성합니다.
- 친구 추가와 술자리 기록 생성 화면을 현재 API에 연결합니다.
- 실제 로그인 구현 시 `X-User-Id` 임시 헤더를 인증 사용자 정보로 교체합니다.
