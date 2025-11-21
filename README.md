# Learning Platform - 회원가입 기능

Spring Boot 3.2 + React 18 + TypeScript로 구현한 학습 플랫폼 회원가입 기능

## 📚 기술 스택

### Backend
- Java 17
- Spring Boot 3.2.5
- Spring Data JPA
- H2 Database (개발용)
- Lombok

### Frontend
- React 18
- TypeScript 5
- Vite
- Axios

---

## 🚀 실행 방법

### 1. 백엔드 실행

```bash
# 프로젝트 루트에서
./gradlew bootRun

# 또는 IDE에서 LearningPlatformApplication.java 실행
```

서버가 `http://localhost:8080`에서 실행됩니다.

#### H2 Console 접속
- URL: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:testdb`
- Username: `sa`
- Password: (비워두기)

### 2. 프론트엔드 실행

```bash
cd frontend
npm install  # 최초 1회만
npm run dev
```

프론트엔드가 `http://localhost:5173`에서 실행됩니다.

---

## 📁 프로젝트 구조

### Backend
```
src/main/java/com/learning/platform/
├── LearningPlatformApplication.java
├── common/
│   ├── entity/
│   │   └── BaseTimeEntity.java
│   ├── exception/
│   │   ├── BusinessException.java
│   │   ├── NotFoundException.java
│   │   ├── DuplicateException.java
│   │   └── GlobalExceptionHandler.java
│   ├── constant/
│   │   └── ErrorCode.java
│   └── dto/
│       └── ErrorResponse.java
├── config/
│   ├── JpaConfig.java
│   └── WebMvcConfig.java
└── domain/user/
    ├── controller/
    │   └── UserController.java
    ├── service/
    │   ├── UserService.java
    │   └── UserServiceImpl.java
    ├── repository/
    │   └── UserRepository.java
    ├── entity/
    │   ├── User.java
    │   └── UserStatus.java
    ├── dto/
    │   ├── request/
    │   │   └── CreateUserRequest.java
    │   └── response/
    │       └── UserResponse.java
    └── exception/
        ├── UserNotFoundException.java
        └── DuplicateEmailException.java
```

### Frontend
```
frontend/src/
├── App.tsx
├── api/
│   ├── axios.ts
│   └── userApi.ts
├── hooks/
│   └── useSignup.ts
├── pages/
│   ├── SignupPage.tsx
│   └── SignupPage.css
└── types/
    └── user.ts
```

---

## 🔌 API 명세

### 회원가입
```http
POST http://localhost:8080/api/users
Content-Type: application/json

{
  "name": "홍길동",
  "email": "hong@example.com",
  "password": "password123"
}
```

**Response (201 Created)**
```json
{
  "id": 1,
  "name": "홍길동",
  "email": "hong@example.com",
  "status": "ACTIVE",
  "createdAt": "2024-01-01T00:00:00",
  "updatedAt": "2024-01-01T00:00:00"
}
```

**Error Response (409 Conflict - 이메일 중복)**
```json
{
  "code": "U002",
  "message": "Email already exists: hong@example.com",
  "timestamp": "2024-01-01T00:00:00"
}
```

**Error Response (400 Bad Request - Validation 실패)**
```json
{
  "code": "C002",
  "message": "Name is required, Email must be valid",
  "timestamp": "2024-01-01T00:00:00"
}
```

### 사용자 조회 (ID)
```http
GET http://localhost:8080/api/users/{id}
```

### 사용자 조회 (이메일)
```http
GET http://localhost:8080/api/users/email/{email}
```

---

## ✅ 구현된 기능

### Backend
- [x] 회원가입 API
- [x] 이메일 중복 체크
- [x] Validation (이름 2-50자, 이메일 형식, 비밀번호 8-100자)
- [x] 예외 처리 (GlobalExceptionHandler)
- [x] CORS 설정
- [x] JPA Auditing (createdAt, updatedAt 자동 관리)

### Frontend
- [x] 회원가입 폼
- [x] 실시간 유효성 검사
- [x] 에러 메시지 표시
- [x] 로딩 상태 관리
- [x] 성공 페이지
- [x] 반응형 디자인

---

## 📝 Validation 규칙

### 이름
- 필수 입력
- 2자 이상 50자 이하

### 이메일
- 필수 입력
- 이메일 형식 (xxx@xxx.xxx)
- 100자 이하
- 중복 불가

### 비밀번호
- 필수 입력
- 8자 이상 100자 이하

---

## 🎨 화면 구성

### 회원가입 폼
- 그라데이션 배경 (보라색 계열)
- 카드 형태 폼 디자인
- 입력 필드별 실시간 유효성 검사
- 에러 메시지 표시
- 제출 중 로딩 상태 표시

### 성공 페이지
- 회원가입 성공 메시지
- 가입된 사용자 정보 표시
- 새로운 회원 가입 버튼

---

## 🧪 테스트 방법

### 1. 정상 회원가입
1. 프론트엔드 접속 (http://localhost:5173)
2. 이름, 이메일, 비밀번호 입력
3. "회원가입" 버튼 클릭
4. 성공 메시지 및 사용자 정보 확인

### 2. 이메일 중복 테스트
1. 동일한 이메일로 재가입 시도
2. "Email already exists" 에러 메시지 확인

### 3. Validation 테스트
- 이름 1자 입력 → "Name must be between 2 and 50 characters"
- 잘못된 이메일 형식 → "Email must be valid"
- 비밀번호 7자 입력 → "Password must be between 8 and 100 characters"

### 4. H2 Database 확인
1. http://localhost:8080/h2-console 접속
2. `SELECT * FROM USERS` 쿼리 실행
3. 가입된 사용자 데이터 확인

---

## 🔧 개발 환경 설정

### 필수 요구사항
- Java 17 이상
- Node.js 18 이상
- npm 또는 yarn

### IDE 권장
- IntelliJ IDEA (백엔드)
- VS Code (프론트엔드)

---

## 📌 컨벤션

프로젝트는 `conventions/` 폴더의 코딩 컨벤션을 따릅니다:
- [00-CONVENTIONS-CORE.md](conventions/00-CONVENTIONS-CORE.md) - 핵심 규칙
- [01-PROJECT-STRUCTURE.md](conventions/01-PROJECT-STRUCTURE.md) - 프로젝트 구조

---

## 📄 License

MIT License
