# MyNewStore Backend (Laravel)

API حديثة لمتجر إلكتروني باستعمال Laravel.

## كيف تبدأ؟

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

## تنظيم المشروع

- `app/Http/Controllers/` : controllers
- `app/Models/` : الموديلات
- `app/Services/` : الخدمات business logic
- `app/Requests/` : validation
- `app/Providers/` : إعدادات التطبيق
- `routes/` : تعريف المسارات
- `database/migrations/` : الجداول
- `database/seeders/` : البيانات الأولية

## كيف تساهم؟

1. Fork المشروع
2. Clone المشروع
3. Branch جديدة
4. Pull Request

## أدوات مستعملة

- Laravel
- Sanctum
- Eloquent
- Laravel Pint
- IDE Helper
