# HUBT Review Platform

Web on tap HUBT tich hop backend Spring Boot 4.0.6. Project phuc vu ngan hang cau hoi, thi thu, xem dap an, nghe nhac YouTube do nguoi dung tu chon va leaderboard online qua API backend.

Repo nay la ban Spring Boot cua web "Tong hop on tap HUBT", trong do frontend tinh nam trong `src/main/resources/static` va backend Java phuc vu API + static files trong cung mot ung dung.

## Tinh nang

- On tap nhieu mon: Co so du lieu, C++, Python va Tri tue nhan tao.
- Thi thu co tuy chinh so cau, thoi gian, che do khong gioi han thoi gian va che do xem dap an ngay sau tung cau.
- Ngan hang cau hoi, phan kien thuc, meo thi va tien do luyen tap.
- Leaderboard online tuong thich endpoint `/api/leaderboard`.
- Tich hop nhac YouTube do nguoi dung tu nhap link/video id.
- Ho tro anh cau hoi cho cac mon can hinh minh hoa.
- Frontend tinh duoc phuc vu truc tiep tu Spring Boot tai `src/main/resources/static`.

## Cong nghe

- Java 21
- Spring Boot 4.0.6
- Gradle Kotlin DSL
- Spring WebMVC, Validation, Security, Actuator

## Cau truc project

```text
.
├── build.gradle.kts
├── compose.yaml
├── README.md
├── src
│   ├── main
│   │   ├── java/com/ilcde/firstproject
│   │   │   ├── HubtReviewPlatformApplication.java
│   │   │   ├── DemoController.java
│   │   │   ├── LeaderboardController.java
│   │   │   ├── LeaderboardEntry.java
│   │   │   ├── LeaderboardService.java
│   │   │   └── SecurityConfig.java
│   │   └── resources
│   │       ├── application.properties
│   │       └── static
│   │           ├── index.html
│   │           ├── app.js
│   │           ├── styles.css
│   │           └── *-question-data.js
│   └── test/java/com/ilcde/firstproject
└── gradle/wrapper
```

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

## Build va test

```powershell
.\gradlew.bat clean build
```

Ket qua build se tao file jar tai:

```text
build/libs/hubt-review-platform-0.0.1-SNAPSHOT.jar
```

Chay jar:

```powershell
java -jar build\libs\hubt-review-platform-0.0.1-SNAPSHOT.jar
```

## Cau hinh moi truong

Project chay duoc ngay ma khong can database. Leaderboard hien duoc luu trong bo nho cua backend, phu hop cho ban demo/public GitHub va co the doi sang database sau neu can.

Khong commit file `.env`. Hay copy `.env.example` thanh `.env` khi can chinh port, gioi han leaderboard hoac chay Docker Compose de mo rong backend local.

Bien quan trong:

- `SERVER_PORT`
- `LEADERBOARD_MAX_ROWS`
- `LEADERBOARD_ADMIN_TOKEN`

`LEADERBOARD_ADMIN_TOKEN` chi dung neu muon goi `DELETE /api/leaderboard` de xoa bang xep hang.

## API

### Health check

```http
GET /api/health
```

Response mau:

```json
{
  "status": "ok",
  "service": "hubt-review-platform",
  "time": "2026-06-17T10:00:00Z"
}
```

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

Sap xep leaderboard:

- Diem phan tram cao hon dung truoc.
- Neu bang phan tram, so cau dung cao hon dung truoc.
- Neu van bang, tong so cau lon hon dung truoc.
- Neu van bang, thoi gian lam bai ngan hon dung truoc.

## GitHub Actions

Repo co workflow `.github/workflows/ci.yml` de tu dong build tren GitHub Actions moi khi push hoac mo pull request vao branch `main`.

Workflow su dung:

- Windows runner
- Java 21
- Gradle wrapper
- Lenh `gradlew.bat clean build --no-daemon --console=plain`

## Bao mat khi public GitHub

- Khong dua `.env`, token, mat khau database, file `.zip`, `.exe`, `.pdf`, `.docx` len repo.
- Moi gia tri co kha nang nhay cam deu doc tu bien moi truong, khong hardcode trong source.
- Backend public khong yeu cau login de phuc vu frontend va API hoc tap.
- Cache Gradle, output build, IDE config va file local deu duoc loai bo bang `.gitignore`.
