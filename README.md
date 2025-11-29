# Backend Framework
본 프로젝트는 Express를 기반으로 **POST / GET / PUT / DELETE 각각 2개씩, 총 8개의 API**를 구현하고, **2xx / 4xx / 5xx 상태 코드** 포함, 요청 로깅 미들웨어와 표준 응답 포맷을 적용한 백엔드 과제입니다.

---

## 📁 프로젝트 구조
```
src/
 ├── middleware/
 │     └── logger.js
 ├── routes/
 │     └── pets.routes.js
 ├── utils/
 │     └── response.js
 └── app.js
```

---

## 🚀 실행 방법
```
npm install
npm run start
```

서버 정상 실행 시:
```
🚀 Pet API server running on port 3000
```

---

## 📌 API
| 메서드 | 엔드포인트 | 설명 | 성공 응답 | 오류 응답 |
|--------|------------|-------|-----------|-----------|
| POST | `/pets` | 한 마리 생성 | ![](screenshots/post-pet-success-201.png) | ![](screenshots/post-pet-error-400.png) |
| POST | `/pets/bulk` | 여러 마리 생성 | ![](screenshots/post-bulk-success-201.png) | ![](screenshots/post-bulk-error-400.png) |
| GET | `/pets` | 전체 조회 | ![](screenshots/get-all-success-200.png) | — |
| GET | `/pets/:id` | 특정 조회 | ![](screenshots/get-one-success-200.png) | ![](screenshots/get-one-error-500.png) |
| PUT | `/pets/:id` | 전체 정보 수정 | ![](screenshots/put-full-success-200.png) | ![](screenshots/put-full-error-400.png) |
| PUT | `/pets/:id/status` | 부분 정보 수정 | ![](screenshots/put-status-success-200.png) | ![](screenshots/put-status-error-500.png) |
| DELETE | `/pets/:id` | 한 마리 삭제 | ![](screenshots/delete-one-success-200.png) | ![](screenshots/delete-one-error-404.png) |
| DELETE | `/pets` | 전체 삭제 | ![](screenshots/delete-all-success-200.png) | — |

---

## 🖥 서버 로그
logger middleware가 출력하는 실제 서버 실행 로그입니다.

![](screenshots/terminal-log.png)
