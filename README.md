# HUBT Review Platform

Web on tap HUBT tich hop backend Spring Boot 4.0.6. Project phuc vu ngan hang cau hoi, thi thu, xem dap an, nghe nhac YouTube do nguoi dung tu chon va leaderboard online qua API backend.

## Tinh nang

- On tap nhieu mon: Co so du lieu, C++, Python va Tri tue nhan tao.
- Thi thu co tuy chinh so cau, thoi gian, che do khong gioi han thoi gian va che do xem dap an ngay sau tung cau.
- Ngan hang cau hoi, phan kien thuc, meo thi va tien do luyen tap.
- Leaderboard online tuong thich endpoint `/api/leaderboard`.
- Frontend tinh duoc phuc vu truc tiep tu Spring Boot tai `src/main/resources/static`.

## Cong nghe

- Java 21
- Spring Boot 4.0.6
- Gradle Kotlin DSL
- Spring WebMVC, Validation, Security, Actuator

## Chay local

```powershell
cd C:\Users\ilcde\Music\web_on_tap\firstproject\hubt-review-platform
.\gradlew.bat bootRun
```

Mo trinh duyet tai:

```text
http://localhost:8080
```

Kiem tra backend:

```text
GET http://localhost:8080/api/health
GET http://localhost:8080/api/leaderboard
```

## Cau hinh moi truong

Project chay duoc ngay ma khong can database. Leaderboard hien duoc luu trong bo nho cua backend, phu hop cho ban demo/public GitHub va co the doi sang database sau neu can.

Khong commit file `.env`. Hay copy `.env.example` thanh `.env` khi can chinh port, gioi han leaderboard hoac chay Docker Compose de mo rong backend local.

Bien quan trong:

- `SERVER_PORT`
- `LEADERBOARD_MAX_ROWS`
- `LEADERBOARD_ADMIN_TOKEN`

`LEADERBOARD_ADMIN_TOKEN` chi dung neu muon goi `DELETE /api/leaderboard` de xoa bang xep hang.

## Leaderboard API

```http
GET /api/leaderboard
POST /api/leaderboard
DELETE /api/leaderboard
```

Body `POST` mau:

```json
{
  "id": "rank-1",
  "subjectId": "csdl",
  "subjectTitle": "Co so du lieu",
  "name": "Student",
  "date": "2026-06-17T00:00:00Z",
  "correct": 50,
  "total": 60,
  "percent": 83,
  "timeout": false,
  "infinite": false,
  "elapsedSeconds": 1800
}
```

## Bao mat khi public GitHub

- Khong dua `.env`, token, mat khau database, file `.zip`, `.exe`, `.pdf`, `.docx` len repo.
- Moi gia tri co kha nang nhay cam deu doc tu bien moi truong, khong hardcode trong source.
- Backend public khong yeu cau login de phuc vu frontend va API hoc tap.
