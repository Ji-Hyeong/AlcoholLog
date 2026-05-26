# ERD

음주록 MVP의 ERD 초안입니다. 실제 구현은 JPA 엔티티를 기준으로 관리하고, 이 문서는 포트폴리오 설명용으로 유지합니다.

```mermaid
erDiagram
    USERS ||--o{ FRIENDS : owns
    USERS ||--o{ DRINKING_SESSIONS : owns
    USERS ||--o{ HASHTAGS : owns
    USERS ||--o{ MOOD_TAGS : owns

    DRINKING_SESSIONS ||--o{ SESSION_FRIENDS : includes
    FRIENDS ||--o{ SESSION_FRIENDS : joins

    DRINKING_SESSIONS ||--o{ SESSION_IMAGES : has

    DRINKING_SESSIONS ||--o{ SESSION_HASHTAGS : has
    HASHTAGS ||--o{ SESSION_HASHTAGS : tags

    DRINKING_SESSIONS ||--o{ SESSION_MOOD_TAGS : has
    MOOD_TAGS ||--o{ SESSION_MOOD_TAGS : marks

    USERS {
        bigint id PK
        varchar email UK
        varchar nickname
        timestamptz created_at
        timestamptz updated_at
    }

    FRIENDS {
        bigint id PK
        bigint owner_id FK
        varchar name
        varchar relationship
        timestamptz last_included_at
        bigint included_count
        timestamptz created_at
        timestamptz updated_at
    }

    DRINKING_SESSIONS {
        bigint id PK
        bigint owner_id FK
        varchar title
        varchar purpose
        date session_date
        varchar time_slot
        varchar place_name
        varchar main_drink
        text memo
        text next_conversation
        timestamptz created_at
        timestamptz updated_at
    }

    SESSION_FRIENDS {
        bigint id PK
        bigint session_id FK
        bigint friend_id FK
        timestamptz created_at
        timestamptz updated_at
    }

    SESSION_IMAGES {
        bigint id PK
        bigint session_id FK
        varchar image_url
        varchar original_file_name
        varchar content_type
        bigint size_bytes
        int sort_order
        timestamptz created_at
        timestamptz updated_at
    }

    HASHTAGS {
        bigint id PK
        bigint owner_id FK
        varchar name
        timestamptz created_at
        timestamptz updated_at
    }

    SESSION_HASHTAGS {
        bigint id PK
        bigint session_id FK
        bigint hashtag_id FK
        timestamptz created_at
        timestamptz updated_at
    }

    MOOD_TAGS {
        bigint id PK
        bigint owner_id FK
        varchar name
        timestamptz created_at
        timestamptz updated_at
    }

    SESSION_MOOD_TAGS {
        bigint id PK
        bigint session_id FK
        bigint mood_tag_id FK
        timestamptz created_at
        timestamptz updated_at
    }
```
