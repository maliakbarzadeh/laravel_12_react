# تست API Routes در Laravel + React Dashboard

## مشکل حل شده

مشکل اصلی این بود که **روت‌های API** در `bootstrap/app.php` تعریف نشده بودند، بنابراین Laravel آنها را نمی‌شناخت و تمام درخواست‌ها به روت‌های web هدایت می‌شدند.

## تغییرات انجام شده

### 1. اضافه کردن روت‌های API به bootstrap/app.php
```php
->withRouting(
    web: __DIR__.'/../routes/web.php',
    api: __DIR__.'/../routes/api.php',        // ✅ اضافه شد
    commands: __DIR__.'/../routes/console.php',
    health: '/up',
)
```

### 2. پیکربندی Sanctum Middleware
```php
->withMiddleware(function (Middleware $middleware): void {
    $middleware->api(prepend: [
        \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
    ]);
})
```

### 3. تنظیم SANCTUM_STATEFUL_DOMAINS در .env
```env
SANCTUM_STATEFUL_DOMAINS=localhost,127.0.0.1,127.0.0.1:8000,localhost:8000
```

### 4. پیکربندی axios برای CSRF و Credentials
```javascript
// در bootstrap.js
window.axios.defaults.withCredentials = true;
window.axios.defaults.baseURL = window.location.origin;
```

### 5. به‌روزرسانی AuthContext برای دریافت CSRF Cookie
```javascript
// قبل از هر درخواست API
await axios.get('/sanctum/csrf-cookie');
```

## روت‌های API موجود

حالا این روت‌ها به درستی کار می‌کنند:

```
POST   /api/login      - ورود کاربر
POST   /api/logout     - خروج کاربر (نیاز به احراز هویت)
POST   /api/register   - ثبت نام کاربر
GET    /api/user       - دریافت اطلاعات کاربر (نیاز به احراز هویت)
```

## تست دستی API

### 1. تست ورود (Login)
```bash
curl -X POST http://127.0.0.1:8000/api/login \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password"
  }'
```

### 2. تست دریافت اطلاعات کاربر
```bash
# ابتدا token را از درخواست login دریافت کنید
curl -X GET http://127.0.0.1:8000/api/user \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Accept: application/json"
```

## مراحل تست در مرورگر

### 1. باز کردن Developer Tools
- `F12` یا `Ctrl+Shift+I` در مرورگر
- رفتن به تب **Network**

### 2. تست Login
1. رفتن به `http://127.0.0.1:8000/login`
2. وارد کردن اطلاعات:
   - Email: `admin@example.com`
   - Password: `password`
3. کلیک روی **Sign in**

### 3. بررسی Network Requests
در Developer Tools باید این درخواست‌ها را ببینید:

1. **GET** `/sanctum/csrf-cookie` - دریافت CSRF token
2. **POST** `/api/login` - درخواست ورود
3. **GET** `/api/user` - دریافت اطلاعات کاربر

### 4. تست Dashboard
بعد از ورود موفق، باید به صفحه Dashboard هدایت شوید و این درخواست‌ها ارسال شوند:

1. **GET** `/sanctum/csrf-cookie`
2. **GET** `/api/user` - بررسی وضعیت احراز هویت

## اشکال‌زدایی

### اگر درخواست‌های API کار نمی‌کنند:

1. **بررسی کنسول مرورگر**:
   ```javascript
   // در کنسول مرورگر
   console.log(window.axios.defaults);
   ```

2. **بررسی روت‌ها**:
   ```bash
   php artisan route:list
   ```

3. **پاک کردن کش**:
   ```bash
   php artisan config:clear
   php artisan cache:clear
   php artisan route:clear
   ```

4. **بررسی لاگ‌ها**:
   ```bash
   tail -f storage/logs/laravel.log
   ```

### خطاهای رایج و راه‌حل‌ها:

#### 1. CORS Error
- مطمئن شوید که `SANCTUM_STATEFUL_DOMAINS` شامل دامنه شما است
- بررسی کنید که `withCredentials: true` تنظیم شده باشد

#### 2. 419 CSRF Token Mismatch
- مطمئن شوید که `/sanctum/csrf-cookie` قبل از درخواست‌های POST فراخوانی می‌شود
- بررسی کنید که `withCredentials: true` فعال باشد

#### 3. 401 Unauthorized
- مطمئن شوید که token در localStorage ذخیره شده
- بررسی کنید که Authorization header به درستی تنظیم شده

#### 4. روت‌های API پیدا نمی‌شوند
- مطمئن شوید که `api: __DIR__.'/../routes/api.php'` در `bootstrap/app.php` اضافه شده

## وضعیت فعلی

✅ روت‌های API به درستی تعریف شده‌اند  
✅ Sanctum middleware پیکربندی شده  
✅ CSRF protection فعال است  
✅ axios برای SPA پیکربندی شده  
✅ Bootstrap UI به جای Tailwind استفاده می‌شود  

اکنون سیستم ورود و داشبورد باید به طور کامل کار کند!