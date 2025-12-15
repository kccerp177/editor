# 서버 배포 가이드

## 프로젝트 구조
이 프로젝트는 두 부분으로 구성되어 있습니다:
1. **react-planner (Frontend)** - React 기반의 평면도 편집기
2. **Floor_Plan Backend** - Spring Boot 기반의 아파트 검색 API 서버

## 배포 방법

### 옵션 1: 모두 같은 서버에 배포 (권장)

#### 1단계: Backend 빌드 및 배포

```bash
# Floor_Plan 백엔드 디렉토리로 이동
cd C:\Users\kccerp177\Desktop\test\Floor_Plan\backend

# Gradle로 빌드
./gradlew clean build

# 빌드된 JAR 파일 확인
# 위치: build/libs/floor-plan-0.0.1-SNAPSHOT.jar (이름은 다를 수 있음)

# 서버에서 실행 (포트 8080)
java -jar build/libs/floor-plan-0.0.1-SNAPSHOT.jar
```

**서버 환경에서 백그라운드 실행:**
```bash
# nohup으로 백그라운드 실행
nohup java -jar floor-plan-0.0.1-SNAPSHOT.jar > app.log 2>&1 &

# 또는 systemd 서비스로 등록 (Linux)
sudo nano /etc/systemd/system/floorplan-api.service
```

**systemd 서비스 파일 예시:**
```ini
[Unit]
Description=Floor Plan API Service
After=network.target

[Service]
Type=simple
User=your-user
WorkingDirectory=/path/to/your/app
ExecStart=/usr/bin/java -jar /path/to/floor-plan-0.0.1-SNAPSHOT.jar
Restart=always

[Install]
WantedBy=multi-user.target
```

#### 2단계: Frontend 빌드

```bash
# react-planner 디렉토리로 이동
cd C:\Users\kccerp177\Desktop\test\react-planner-master

# 프로덕션 빌드
npm run build

# 빌드된 파일 위치: demo/dist/
```

#### 3단계: Nginx로 배포

**Nginx 설치 (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install nginx
```

**Nginx 설정 파일:**
```nginx
# /etc/nginx/sites-available/floorplan

server {
    listen 80;
    server_name your-domain.com;  # 실제 도메인으로 변경

    # React Frontend
    location / {
        root /var/www/floorplan/demo/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # Backend API 프록시
    location /api/ {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Gzip 압축 (성능 향상)
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript application/json;
}
```

**Nginx 설정 활성화:**
```bash
# 심볼릭 링크 생성
sudo ln -s /etc/nginx/sites-available/floorplan /etc/nginx/sites-enabled/

# 설정 테스트
sudo nginx -t

# Nginx 재시작
sudo systemctl restart nginx
```

**파일 업로드:**
```bash
# 로컬에서 서버로 파일 복사 (SCP 사용)
scp -r demo/dist/* user@your-server:/var/www/floorplan/demo/dist/

# 또는 rsync 사용 (더 효율적)
rsync -avz --progress demo/dist/ user@your-server:/var/www/floorplan/demo/dist/
```

---

### 옵션 2: Docker로 배포

#### Dockerfile 작성

**Backend Dockerfile:**
```dockerfile
# Floor_Plan/backend/Dockerfile

FROM openjdk:17-jdk-slim
WORKDIR /app
COPY build/libs/floor-plan-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

**Frontend Dockerfile:**
```dockerfile
# react-planner-master/Dockerfile

FROM node:16 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/demo/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf (Frontend용):**
```nginx
server {
    listen 80;
    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://backend:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./Floor_Plan/backend
      dockerfile: Dockerfile
    ports:
      - "8080:8080"
    environment:
      - SPRING_PROFILES_ACTIVE=prod
    restart: always

  frontend:
    build:
      context: ./react-planner-master
      dockerfile: Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: always
```

**Docker로 실행:**
```bash
# 빌드 및 실행
docker-compose up -d

# 로그 확인
docker-compose logs -f

# 중지
docker-compose down
```

---

### 옵션 3: AWS 배포

#### AWS EC2 배포

1. **EC2 인스턴스 생성**
   - Ubuntu 20.04 LTS
   - t2.medium 이상 권장
   - 보안 그룹: 80 (HTTP), 443 (HTTPS), 22 (SSH) 포트 오픈

2. **서버 초기 설정**
```bash
# SSH 접속
ssh -i your-key.pem ubuntu@your-ec2-ip

# 시스템 업데이트
sudo apt update && sudo apt upgrade -y

# Java 설치
sudo apt install openjdk-17-jdk -y

# Node.js 설치
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install -y nodejs

# Nginx 설치
sudo apt install nginx -y
```

3. **파일 업로드 및 배포**
```bash
# 로컬에서 파일 업로드
scp -i your-key.pem floor-plan.jar ubuntu@your-ec2-ip:/home/ubuntu/
scp -i your-key.pem -r demo/dist ubuntu@your-ec2-ip:/home/ubuntu/
```

4. **위의 "옵션 1" 가이드를 따라 Nginx 설정**

#### AWS S3 + CloudFront (Frontend만)

**프론트엔드를 S3에 정적 호스팅:**

```bash
# AWS CLI 설치 및 설정
aws configure

# S3 버킷 생성
aws s3 mb s3://your-floorplan-bucket

# 빌드 파일 업로드
aws s3 sync demo/dist/ s3://your-floorplan-bucket --acl public-read

# 정적 웹사이트 호스팅 활성화
aws s3 website s3://your-floorplan-bucket --index-document index.html
```

**CloudFront 설정:**
- AWS Console에서 CloudFront 배포 생성
- Origin: S3 버킷
- Viewer Protocol Policy: Redirect HTTP to HTTPS
- Default Root Object: index.html

**Backend는 EC2나 Elastic Beanstalk에 배포**

---

### 옵션 4: Vercel/Netlify (Frontend) + Heroku (Backend)

#### Frontend - Vercel 배포

```bash
# Vercel CLI 설치
npm i -g vercel

# 프로젝트 루트에서
cd react-planner-master
vercel

# 프로덕션 배포
vercel --prod
```

#### Backend - Heroku 배포

```bash
# Heroku CLI 설치 후
cd Floor_Plan/backend

# Git 초기화 (아직 안 했다면)
git init
git add .
git commit -m "Initial commit"

# Heroku 앱 생성
heroku create your-floorplan-api

# 배포
git push heroku main

# 로그 확인
heroku logs --tail
```

---

## 중요: 배포 전 설정 변경

### 1. API URL 변경

**react-planner-master/demo/src/floorplan/services/api.js:**
```javascript
// 개발 환경
// const API_BASE_URL = 'http://localhost:8080/api';

// 프로덕션 환경 (실제 서버 주소로 변경)
const API_BASE_URL = 'https://your-domain.com/api';

// 또는 환경 변수 사용
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
```

### 2. CORS 설정 (Backend)

**Floor_Plan/backend/src/main/java/com/floorplan/config/WebConfig.java:**
```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("https://your-domain.com") // 프론트엔드 도메인
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

### 3. 환경 변수 설정

**application-prod.properties (Backend):**
```properties
server.port=8080
spring.profiles.active=prod

# 데이터베이스 설정 (필요시)
spring.datasource.url=jdbc:mysql://your-db-host:3306/floorplan
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

---

## SSL/HTTPS 설정 (Let's Encrypt)

```bash
# Certbot 설치
sudo apt install certbot python3-certbot-nginx

# SSL 인증서 발급
sudo certbot --nginx -d your-domain.com

# 자동 갱신 확인
sudo certbot renew --dry-run
```

Nginx 설정이 자동으로 업데이트되어 HTTPS가 활성화됩니다.

---

## 배포 체크리스트

- [ ] Backend JAR 파일 빌드 완료
- [ ] Frontend 프로덕션 빌드 완료
- [ ] API URL 프로덕션 주소로 변경
- [ ] CORS 설정 확인
- [ ] 환경 변수 설정
- [ ] 데이터베이스 연결 확인 (사용 시)
- [ ] Nginx/웹서버 설정 완료
- [ ] SSL 인증서 설정 (HTTPS)
- [ ] 방화벽/보안 그룹 설정
- [ ] 백업 전략 수립
- [ ] 모니터링 도구 설정 (선택사항)

---

## 모니터링 및 로그

### Backend 로그
```bash
# Spring Boot 로그 확인
tail -f /var/log/floorplan/app.log

# 또는 systemd 서비스 로그
sudo journalctl -u floorplan-api -f
```

### Nginx 로그
```bash
# 액세스 로그
tail -f /var/log/nginx/access.log

# 에러 로그
tail -f /var/log/nginx/error.log
```

### PM2로 관리 (선택사항)
```bash
# PM2 설치
npm install -g pm2

# 백엔드 실행
pm2 start "java -jar floor-plan.jar" --name floorplan-api

# 상태 확인
pm2 status

# 로그 확인
pm2 logs floorplan-api

# 서버 재시작 시 자동 실행
pm2 startup
pm2 save
```

---

## 성능 최적화

### 1. Frontend
- Gzip 압축 활성화 (Nginx)
- 이미지 최적화
- CDN 사용 (CloudFront, Cloudflare 등)
- 브라우저 캐싱 설정

### 2. Backend
- 데이터베이스 인덱싱
- 캐싱 (Redis 등)
- Connection Pool 설정
- JVM 힙 메모리 조정

```bash
# JVM 옵션 예시
java -Xms512m -Xmx2048m -jar floor-plan.jar
```

---

## 문제 해결

### 1. API 연결 안 됨
- 백엔드 서버 실행 확인: `curl http://localhost:8080/api/health`
- CORS 설정 확인
- 방화벽/보안 그룹 확인

### 2. 빌드 파일이 로드 안 됨
- Nginx 설정 확인
- 파일 권한 확인: `sudo chmod -R 755 /var/www/floorplan`

### 3. HTTPS 리다이렉트 루프
- Nginx 설정에서 proxy_set_header 확인
- CloudFront/로드밸런서 설정 확인

---

## 추천 배포 구성

**소규모 프로젝트:**
- Frontend: Vercel 또는 Netlify
- Backend: Heroku 또는 Railway

**중규모 프로젝트:**
- 하나의 EC2 인스턴스 (Nginx + Spring Boot)
- RDS (데이터베이스 사용 시)

**대규모 프로젝트:**
- Frontend: S3 + CloudFront
- Backend: ECS 또는 EKS (Docker)
- 로드 밸런서 (ALB)
- RDS + ElastiCache (Redis)
- Auto Scaling

---

## 연락처 및 지원

문제가 발생하면 다음을 확인하세요:
1. 로그 파일
2. 브라우저 개발자 도구 (F12) 콘솔
3. 네트워크 탭에서 API 요청 확인
