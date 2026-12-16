# NUBIO — AI Agency (Next.js)

سایت آژانس هوش مصنوعی **NUBIO**: لندینگ فارسی RTL، ثبت‌نام سه‌مرحله‌ای شخصی‌سازی‌شده و داشبورد شخصی — بازنویسی‌شده روی استک `site-stack-v1`.

> دموی زنده (نسخه منتشرشده): https://yeganomaly.github.io/nubio/

## استک و نسخه‌ها

| لایه | انتخاب | نسخه |
|---|---|---|
| فریم‌ورک | Next.js App Router (static export) | 16.5.2 |
| UI runtime | React | 19.3.1 |
| زبان | TypeScript (strict) | ^5 |
| استایل | Tailwind CSS + `tw-animate-css` | 4.3.3 / ^1.5.0 |
| کامپوننت | shadcn/ui (style: `radix-nova`, `rtl: true`) روی `radix-ui` | 4.24.1 / ^1.8.4 |
| آیکون | `lucide-react` | ^1.93.0 |
| موشن | `motion` (برای springs/layout در آینده؛ انیمیشن‌های فعلی CSS هستند) | ^15.0.3 |
| Toast | `sonner` | ^2.0.8 |
| فونت | Estedad Variable — `@fontsource-variable/estedad` (self-hosted woff2، بدون CDN) | ^5.3.1 |

## اجرا

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # خروجی استاتیک در out/
npm run lint
npx tsc --noEmit
```

## مسیرها

- `/` — لندینگ (هیرو، خدمات bento، پکیج‌ها، مراحل کار، CTA)
- `/start/` — ثبت‌نام/ویرایش پروفایل: نقش → دو سوال → ساخت اکانت
- `/dashboard/` — داشبورد شخصی: خلاصه، همه خدمات، درخواست‌ها، تنظیمات

داده‌ها فقط در `localStorage` مرورگر ذخیره می‌شوند (`nubio.profile.v1`، `nubio.orders.v1`، `nubio.checks.v1`).

## انتشار روی GitHub Pages (زیرمسیر `/nubio`)

با هر push روی برنچ `main`، ورک‌فلو `.github/workflows/deploy.yml` خودش lint و typecheck را اجرا می‌کند، با `NEXT_BASE_PATH=/nubio` بیلد استاتیک می‌گیرد و خروجی `out/` را روی GitHub Pages منتشر می‌کند (Pages روی حالت GitHub Actions تنظیم است).

بیلد دستی:

```bash
NEXT_BASE_PATH=/nubio npm run build
```

## تصمیم‌های طراحی و موشن

- توکن‌های معنایی در `src/app/globals.css` (بنفش `#5a34d7`، کرم `#f4f2e8`، صورتی `#ff6fa5`، ink `#14112b`)؛ کنتراست AA برای متن‌ها و وضعیت‌ها.
- یک لحظه موشن هماهنگ در هر صفحه: ریویل هیرو با stagger (CSS keyframes، فقط transform/opacity)؛ تعویض مرحله ویزارد و تب‌ها ۲۲۰ms؛ دیالوگ ۲۰۰ms؛ فیدبک فشردن دکمه ۱۵۰ms با `scale(0.97)`.
- حرکت‌های hover فقط داخل `@media (hover: hover) and (pointer: fine)`؛ `prefers-reduced-motion` حرکت را حذف و فید را نگه می‌دارد.
- RTL کامل: `dir="rtl"` روی `html`، `dir="rtl"` روی Radix Tabs، ویژگی‌های منطقی Tailwind (`ps/pe/ms/me/start/end`).
