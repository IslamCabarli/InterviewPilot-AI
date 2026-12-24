# Production Deployment Guide — InterviewPilot AI

Bu sənəd domen və server (VPS) alındıqdan sonra **InterviewPilot AI** layihəsini təhlükəsiz şəkildə production mühitinə çıxarmaq üçün addım-addım təlimatdır.

## Arxitektura (Production)

- **Yalnız Caddy (`80`, `443`) internetə açıqdır** — avtomatik Let's Encrypt TLS sertifikatı, HSTS və təhlükəsizlik başlıqları.
- **PostgreSQL, Redis, PHP-FPM, Reverb, Queue, Scheduler, STT, TTS** yalnız daxili Docker şəbəkəsində işləyir (host-a port publish olunmur).
- **Frontend**: `npm ci` + `npm run build` ilə yığılır və non-root Nginx ilə statik fayl + CSP başlıqları ilə servis olunur.
- **Auth**: Sanctum HttpOnly + Secure + SameSite=Lax cookie + CSRF (browser `localStorage`-da token saxlanmır); API Bearer token-ları 24 saat müddətli və istifadəçi başına maksimum 5 aktiv token ilə limitlidir.

## 1. Server və DNS Hazırlığı

1. Domeninizin DNS qeydlərində `A` (və varsa `AAAA`) rekordunu serverin IP ünvanına yönləndirin (məs. `app.yourdomain.com -> SERVER_IP`).
2. Serverdə firewall (UFW) ilə yalnız `22` (SSH), `80` (HTTP) və `443` (HTTPS) portlarını açın:
   ```bash
   sudo ufw allow 22/tcp
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   sudo ufw allow 443/udp
   sudo ufw enable
   ```
3. Docker və Docker Compose plugin-ini quraşdırın.

## 2. Environment Faylını Hazırlayın

```bash
git clone https://github.com/IslamCabarli/InterviewPilot-AI.git
cd InterviewPilot-AI
cp .env.production.example .env.production
chmod 600 .env.production
```

`.env.production` daxilində bütün `CHANGE_ME_*` dəyərlərini güclü təsadüfi açarlarla əvəz edin:

```bash
# Güclü secret generator nümunələri:
openssl rand -base64 32   # DB_PASSWORD, REDIS_PASSWORD, SPEECH_SERVICE_SECRET, REVERB_APP_SECRET
openssl rand -hex 16      # REVERB_APP_KEY
```

`DOMAIN`, `ACME_EMAIL`, `APP_URL`, `FRONTEND_URL`, `SESSION_DOMAIN`, `SANCTUM_STATEFUL_DOMAINS`, `REVERB_HOST`, `REVERB_ALLOWED_ORIGINS` dəyərlərini öz domeninizə uyğun yazın.

`APP_KEY` yaratmaq üçün:
```bash
docker compose -f docker-compose.prod.yml --env-file .env.production run --rm --no-deps backend php artisan key:generate --show
```
Çıxan `base64:...` dəyərini `.env.production` faylındakı `APP_KEY=` sətrinə yazın.

## 3. Servisləri Başladın

Ollama-nı Docker daxilində işlətmək üçün (`--profile ollama`):
```bash
docker compose -f docker-compose.prod.yml --env-file .env.production --profile ollama up -d --build
docker compose -f docker-compose.prod.yml --env-file .env.production exec ollama ollama pull llama3.1:8b
```

Əgər Ollama serverin özündə (host GPU ilə) işləyirsə, `.env.production`-da `OLLAMA_URL=http://host.docker.internal:11434` təyin edib `--profile ollama` olmadan başladın:
```bash
docker compose -f docker-compose.prod.yml --env-file .env.production up -d --build
```

> **Qeyd:** Backend konteyneri start zamanı `php artisan app:check-production-config` yoxlamasını işlədir. Əgər `APP_DEBUG=true`, zəif DB/Redis parolu, HTTPS olmayan URL və ya wildcard Reverb origin qalıbsa, konteyner fail-fast edib açılmayacaq.

## 4. Migration, Seed və Admin İstifadəçi

```bash
docker compose -f docker-compose.prod.yml --env-file .env.production exec backend php artisan migrate --force
docker compose -f docker-compose.prod.yml --env-file .env.production exec backend php artisan db:seed --class=RoleSeeder --force
```

Qeydiyyatdan keçdikdən sonra öz hesabınıza admin rolu verin:
```bash
docker compose -f docker-compose.prod.yml --env-file .env.production exec backend php artisan tinker --execute="\App\Models\User::where('email', 'admin@yourdomain.com')->firstOrFail()->assignRole('admin');"
```

## 5. Backup və Restore Drill

Gündəlik cron ilə backup almaq üçün:
```bash
./scripts/backup.sh /var/backups/interviewpilot
```

Restore testi (staging və ya bərpa zamanı):
```bash
./scripts/restore.sh /var/backups/interviewpilot/postgres_YYYYMMDDTHHMMSSZ.dump /var/backups/interviewpilot/storage_YYYYMMDDTHHMMSSZ.tar.gz
```

## 6. Post-Deploy Yoxlama Siyahısı

- `https://app.yourdomain.com/up` → `200 OK`
- `curl -I https://app.yourdomain.com` → HSTS, CSP, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` başlıqları
- Qeydiyyat, email təsdiqi, şifrə bərpası, giriş/çıxış və hesab silmə axınlarını test edin
- Polar dashboard-da production webhook URL-ni `https://app.yourdomain.com/api/webhooks/polar` olaraq qeyd edin
- `docker compose -f docker-compose.prod.yml ps` ilə bütün servislərin `healthy` olduğunu yoxlayın
