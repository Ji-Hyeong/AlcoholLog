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

```bash
./gradlew bootRun
```

기본 DB 접속 정보는 환경 변수로 바꿀 수 있습니다.

```text
DB_URL=jdbc:postgresql://localhost:5432/eumjurok
DB_USERNAME=eumjurok
DB_PASSWORD=eumjurok
```

Swagger UI는 애플리케이션 실행 후 `http://localhost:8080/swagger-ui.html`에서 확인합니다.

## 검증

```bash
./gradlew test
```

테스트는 PostgreSQL 없이 실행할 수 있도록 H2 기반 `test` 프로필을 사용합니다.

## 다음 작업

- 로컬 PostgreSQL 실행 구성을 추가합니다.
- 친구 생성 API와 술자리 기록 생성 API를 Swagger에 노출합니다.
- 이미지 업로드는 실제 저장소를 붙이기 전까지 URL 메타데이터 저장 방식으로 먼저 구현합니다.
