# 남은 일 D-day

마감까지 남은 날을 한 화면에 막대로 보여 주는 할 일 보드. 파이어베이스에 저장되고, 버튼 하나로 구글 캘린더에 마감 일정(D-3·D-1·당일 알림)을 넣는다.

## 처음 한 번 설정 (20분 정도)

### 1. 파이어베이스 프로젝트
1. https://console.firebase.google.com → **프로젝트 추가** → 이름 `dday-board` (애널리틱스는 꺼도 됨)
2. 프로젝트 개요의 **웹(</>)** 아이콘 → 앱 이름 `dday-board` → 등록
3. 화면에 나온 `firebaseConfig` 값들을 `firebase-config.js`에 붙여 넣기

### 2. 로그인 켜기
1. **Authentication → 시작하기 → 로그인 방법 → Google → 사용 설정**(지원 이메일 선택) → 저장
2. **Authentication → 설정 → 승인된 도메인 → 도메인 추가** → `shinhs2549-dev.github.io`

### 3. 저장소(Firestore) 만들기
1. **Firestore Database → 데이터베이스 만들기** → 위치 `asia-northeast3 (서울)` → **프로덕션 모드**
2. **규칙** 탭 → 내용을 모두 지우고 `firestore.rules` 내용을 붙여 넣기 → **게시**

### 4. 구글 캘린더 권한 (Google Cloud 콘솔)
파이어베이스 프로젝트는 같은 이름의 Google Cloud 프로젝트이기도 하다.
1. https://console.cloud.google.com → 위쪽에서 프로젝트 `dday-board` 선택
2. **API 및 서비스 → 라이브러리** → `Google Calendar API` 검색 → **사용**
3. **API 및 서비스 → OAuth 동의 화면**(또는 Google 인증 플랫폼)
   - **대상(Audience)** → 테스트 사용자에 `shinhs2549@gmail.com` 추가
   - **데이터 액세스** → 범위 추가 → `.../auth/calendar.events` 선택 → 저장

### 5. 깃허브에 올리기
1. 깃허브에서 새 저장소 `dday-board` (Public)
2. 이 폴더의 파일을 모두 업로드 (`index.html`, `firebase-config.js`, `manifest.webmanifest`, `firestore.rules`, `README.md`, `icons/` 폴더)
3. **Settings → Pages → Branch: main / (root) → Save**
4. 1~2분 뒤 `https://shinhs2549-dev.github.io/dday-board/` 접속

### 6. 첫 실행
1. **구글 계정으로 로그인** → "확인되지 않은 앱" 경고가 나오면 **고급 → dday-board(으)로 이동** (내가 만든 테스트 앱이라 나오는 경고)
2. 캘린더 권한 체크박스를 켜고 허용
3. 맨 아래 **백업 · 가져오기**를 열고 `tasks-import.json` 내용을 붙여 넣기 → **가져오기**
4. **모두 캘린더로 보내기**

## 홈 화면에 설치
- 아이폰: Safari로 열기 → 공유 → **홈 화면에 추가**
- 학교 PC(크롬·엣지): 주소창 오른쪽 **설치** 아이콘 → 바탕화면·작업 표시줄에 고정

## 알아 둘 것
- 구글 캘린더 로그인은 보안상 약 1시간마다 끝난다. 그 뒤 캘린더 버튼을 누르면 로그인 창이 한 번 더 뜬다. 완료 체크 때 자동 반영을 못 한 일은 버튼이 빨간 **캘린더 ↻** 로 바뀌니 눌러 주면 된다.
- 아이콘을 바꾸려면 `icons/` 안의 세 파일(180·192·512px PNG)을 같은 이름으로 덮어쓰면 된다.
- 이 저장소에는 할 일 내용이 들어 있지 않다. 할 일은 파이어베이스에만 저장되고, 규칙상 주인 계정만 읽을 수 있다.
