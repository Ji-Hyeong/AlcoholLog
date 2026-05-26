-- 음주록 MVP의 초기 스키마입니다.
-- 엔티티 매핑과 포트폴리오용 ERD가 같은 구조를 설명하도록 최소 테이블만 생성합니다.

create table users (
    id bigserial primary key,
    email varchar(255) not null,
    nickname varchar(50) not null,
    created_at timestamptz not null,
    updated_at timestamptz not null,
    constraint uk_users_email unique (email)
);

create table friends (
    id bigserial primary key,
    owner_id bigint not null,
    name varchar(50) not null,
    relationship varchar(30) not null,
    last_included_at timestamptz,
    included_count bigint not null default 0,
    created_at timestamptz not null,
    updated_at timestamptz not null,
    constraint fk_friends_owner foreign key (owner_id) references users (id),
    constraint uk_friends_owner_name_relationship unique (owner_id, name, relationship)
);

create table drinking_sessions (
    id bigserial primary key,
    owner_id bigint not null,
    title varchar(60) not null,
    purpose varchar(120) not null,
    session_date date not null,
    time_slot varchar(20) not null,
    place_name varchar(100),
    main_drink varchar(50),
    memo text,
    next_conversation text,
    created_at timestamptz not null,
    updated_at timestamptz not null,
    constraint fk_drinking_sessions_owner foreign key (owner_id) references users (id)
);

create table session_friends (
    id bigserial primary key,
    session_id bigint not null,
    friend_id bigint not null,
    created_at timestamptz not null,
    updated_at timestamptz not null,
    constraint fk_session_friends_session foreign key (session_id) references drinking_sessions (id),
    constraint fk_session_friends_friend foreign key (friend_id) references friends (id),
    constraint uk_session_friends_session_friend unique (session_id, friend_id)
);

create table session_images (
    id bigserial primary key,
    session_id bigint not null,
    image_url varchar(500) not null,
    original_file_name varchar(255),
    content_type varchar(100),
    size_bytes bigint,
    sort_order integer not null default 0,
    created_at timestamptz not null,
    updated_at timestamptz not null,
    constraint fk_session_images_session foreign key (session_id) references drinking_sessions (id)
);

create table hashtags (
    id bigserial primary key,
    owner_id bigint not null,
    name varchar(40) not null,
    created_at timestamptz not null,
    updated_at timestamptz not null,
    constraint fk_hashtags_owner foreign key (owner_id) references users (id),
    constraint uk_hashtags_owner_name unique (owner_id, name)
);

create table session_hashtags (
    id bigserial primary key,
    session_id bigint not null,
    hashtag_id bigint not null,
    created_at timestamptz not null,
    updated_at timestamptz not null,
    constraint fk_session_hashtags_session foreign key (session_id) references drinking_sessions (id),
    constraint fk_session_hashtags_hashtag foreign key (hashtag_id) references hashtags (id),
    constraint uk_session_hashtags_session_hashtag unique (session_id, hashtag_id)
);

create table mood_tags (
    id bigserial primary key,
    owner_id bigint not null,
    name varchar(40) not null,
    created_at timestamptz not null,
    updated_at timestamptz not null,
    constraint fk_mood_tags_owner foreign key (owner_id) references users (id),
    constraint uk_mood_tags_owner_name unique (owner_id, name)
);

create table session_mood_tags (
    id bigserial primary key,
    session_id bigint not null,
    mood_tag_id bigint not null,
    created_at timestamptz not null,
    updated_at timestamptz not null,
    constraint fk_session_mood_tags_session foreign key (session_id) references drinking_sessions (id),
    constraint fk_session_mood_tags_mood_tag foreign key (mood_tag_id) references mood_tags (id),
    constraint uk_session_mood_tags_session_mood_tag unique (session_id, mood_tag_id)
);

create index idx_friends_owner_last_included_at on friends (owner_id, last_included_at desc);
create index idx_friends_owner_included_count on friends (owner_id, included_count desc);
create index idx_drinking_sessions_owner_session_date on drinking_sessions (owner_id, session_date desc);
create index idx_session_friends_friend_id on session_friends (friend_id);
create index idx_session_hashtags_hashtag_id on session_hashtags (hashtag_id);
create index idx_session_mood_tags_mood_tag_id on session_mood_tags (mood_tag_id);
