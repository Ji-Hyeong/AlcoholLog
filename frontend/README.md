# Frontend

React Native, Expo 기반 앱 작업을 관리합니다.

## 기술 구성

- Expo SDK 55
- React Native 0.83
- Expo Router
- TanStack Query
- React Hook Form
- Zod
- AsyncStorage
- lucide-react-native

## 실행

```bash
npm install
npm run web
```

iOS와 Android는 다음 명령으로 실행합니다.

```bash
npm run ios
npm run android
```

## API 연결

기본 API 주소:

- iOS/Web: `http://localhost:8080`
- Android Emulator: `http://10.0.2.2:8080`

미리보기 사용자와 API를 환경 변수로 지정할 수 있습니다.

```bash
EXPO_PUBLIC_API_URL=http://127.0.0.1:8080 \
EXPO_PUBLIC_USER_ID=1 \
npm run web
```

환경 변수가 없으면 앱의 `연결 설정` 화면에서 개발용 사용자를 생성하고 저장합니다.

## 구현 화면

- 최근 술자리 홈
- 친구 목록과 검색
- 친구 추가
- 술자리 기록 생성
- 기록 생성 중 인라인 친구 추가
- 술자리 기록 상세
- 백엔드 연결 설정

## 다음 작업

- 이미지 업로드 API와 이미지 선택 UI를 연결합니다.
- 이메일 로그인 구현 후 `X-User-Id` 개발 헤더를 제거합니다.
- iOS Simulator와 Android Emulator에서 네이티브 동작을 검증합니다.
