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

```bash
NEXT_BASE_PATH=/nubio npm run build
# سپس محتویات out/ را روی برنچ Pages قرار بده (فایل public/.nojekyll هم داخل خروجی هست)
```

`next.config.ts` خروجی را `output: "export"` با `trailingSlash: true` می‌گیرد و `basePath` را از `NEXT_BASE_PATH` می‌خواند؛ آدرس‌دهی عکس‌ها هم از همان متغیر استفاده می‌کند.

## کرکتر زنده، دموی تعاملی و OG

- `src/components/ghost.tsx`: کرکتر NUBIO — نسخهٔ اصلی (v1) با سیلوئت شبح، چشم‌های براق کج، لپ‌های صورتی و لبخند کوچک؛ حالت‌های `idle | happy | think | sleep | lost`، پلک‌زدن (۵.۴s)، شنا (۶s، ۴px)، و دنبال‌کردن نشانگر موس فقط روی دسکتاپ و بدون `prefers-reduced-motion`.
- کرکتر در لوگو (`brand.tsx`، کاشی بنفش)، کارت بنفش هیرو با برچسب‌های چرخیده، CTA، ثبت‌نام (همراه مرحله‌ها)، داشبورد (خوش‌آمد/حالت خالی) و صفحه ۴۰۴ استفاده می‌شود. آیکون سایت `src/app/icon.svg` است و OG (`public/og.png`، پس‌زمینهٔ بنفش) از قالب `~/.hermes/cache/scratch/og.html` رندر می‌شود.
- `src/components/mini-app-demo.tsx`: ماکت تعاملی مینی‌اپ تلگرامی؛ کاربر می‌تواند قیمت بپرسد، موجودی بگیرد، سفارش بدهد و پرداخت را ببیند (سناریوی نمونه، کاملاً کلاینتی).
- `public/og.png` (۱۲۰۰×۶۳۰) + متادیتای Open Graph/Twitter در `layout.tsx`.

## کاتالوگ دسته‌بندی‌شده خدمات

`CATEGORIES` در `src/lib/nubio.ts` شامل ۸ دسته و ۵۸ سرویس است (پاسخگویی و فروش، اتوماسیون کسب‌وکار، ایجنت‌های تخصصی و دانشی، محتوا و برند، تجارت الکترونیک، کریتورها و اینفلوئنسرها، دیده‌شدن و وب، زیرساخت و عملیات). کامپوننت `src/components/service-catalog.tsx` این دسته‌ها را با Radix Tabs (RTL) در بخش `#catalog` لندینگ و تب «همه خدمات» داشبورد نمایش می‌دهد و برای هر دسته دکمه «درخواست مشاوره» دارد.

## دموی کوچیک هر سرویس

روی هر سرویس در کاتالوگ (`src/components/service-catalog.tsx`) که بزنی، دیالوگ `ServiceDemoDialog` باز می‌شه و دموی تعاملی کوچیکش رو نشون می‌ده:
- داده‌ها: `src/lib/service-demos.ts` — برای هر ۵۸ عنوان سرویس یک `DemoSpec` (انواع: chat، voice، workflow، docs، generate، calendar، stats، showcase، geo، pipeline، inbox، miniapp).
- رندر: `src/components/service-demo-kit.tsx` (کامپوننت‌های تعاملی با تایمر و RTL) و `src/components/service-demo-dialog.tsx` (پوستهٔ دیالوگ + دکمهٔ «همین رو برای من بساز» که دیالوگ درخواست را باز می‌کند).
- اگر برای سرویسی demo تعریف نشده باشد، دیالوگ باز نمی‌شود؛ برای اضافه‌کردن سرویس جدید کافیه یک ورودی در `SERVICE_DEMOS` با کلید دقیق عنوان سرویس اضافه شود.

## مدار خدمات در هیرو

کل بخش هیرو (`section` در `src/app/page.tsx`) بک‌گراند بنفش تمام‌عرض با `dot-grid` دارد؛ کامپوننت `src/components/hero-orbit.tsx` شبح را در مرکز **۴ مدار** می‌گذارد (۴۶٪، ۵۹٪، ۷۲٪، ۸۴٪) و ۶ برچسب سرویس را با چیدمان شبه‌تصادفی (seed ثابت `20261216`، PRNG mulberry32) روی مدارها پخش می‌کند: هر مدار ۱ یا ۲ برچسب، با **جهت چرخش و سرعت مستقل** (۲۴ تا ۵۴ ثانیه) و زاویهٔ شروع تصادفی؛ مدارهای تک‌برچسبی یک «ماهک» نقطه‌ای هم دارند.
- چرخش با متغیر CSS ثبت‌شده (`@property --spin`) است؛ هر برچسب با `rotate(A) translateY(-R) rotate(-A)` همیشه عمودی می‌ماند و شعاع از `50cqw` (container query) می‌آید.
- هاور روی ناحیهٔ مدار (`orbit-card:hover`) همهٔ مدارها را متوقف می‌کند؛ هاور روی هر برچسب آن را `scale: 1.16` بزرگ می‌کند و کلیک روی آن دیالوگ دموی همان سرویس را باز می‌کند.
- در `prefers-reduced-motion` چرخش خاموش است. برای تغییر چیدمان کافی است `SEED` یا `ORBIT_SIZES` در `hero-orbit.tsx` عوض شود.

## تصویرها و لوگوهای فلت دموها

`src/components/flat-art.tsx` یک کتابخانهٔ SVG فلت و هماهنگ با پالت سایت است که داخل دموی سرویس‌ها استفاده می‌شود:
- `GhostBadge` (نشان ایجنت: شبح در کاشی بنفش) در هدر و کنار پیام‌های چت/تماس، `FlatPerson` (آواتار آدم) در دموی تماس و مدیاکیت، `FlatLogo` (لوگوی برند قطعی از روی نام) در اینباکس، جدول‌ها و فیدها.
- `PlatformMark` (اینستاگرام، تلگرام، ایکس، لینکدین، یوتیوب، خبرنامه، نظرات) در تقویم محتوا، فیدها و مدیاکیت؛ `FlatProduct` (هودی، شمع، شلوار، کیف، دوره) در مینی‌اپ و checkout؛ `FlatDocArt` در حالت خالی دموی اسناد؛ `FlatPageArt` در ماکت مرورگر.
- کاشی‌های آیکون گردش‌کار/متریک/وضعیت سرویس با lucide در `service-demo-kit.tsx` (`nodeTile`، `metricTile`، `statusTile`).
- نکتهٔ مهم: در `GhostBadge` از padding درصدی (`p-[12%]`) استفاده نکن — نسبت به عرض والد بزرگ می‌شود؛ به‌جای آن `<Ghost className="size-[76%]" />` داخل flex.

## سئو، ساختار داده و متن‌ها

- متادیتای کامل در `src/app/layout.tsx`: عنوان و توضیح هدفمند، `keywords`، canonical، robots و OpenGraph/Twitter با تصویر `og.png`.
- داده‌های ساخت‌یافته (JSON-LD) در `src/app/page.tsx`: `Organization`، `WebSite`، `ItemList` از `SERVICES` و `FAQPage` (۷ سؤال) — باید هم‌خوان با بخش قابل‌دیدن `#faq` بمانند.
- بخش `#faq` (آکاردئون `details/summary`، بدون جاوااسکریپت) و لینک آن در NAV هدر/فوتر و `#faq` در منوی موبایل.
- `public/sitemap.xml` (آدرس‌های `/nubio/` و `/nubio/start/`) و `public/robots.txt`. توجه: robots.txt در مسیر زیرشاخه `/nubio/` خوانده نمی‌شود (robots فقط از ریشهٔ دامنه خوانده می‌شود و ریشه متعلق به سایت شخصی است)؛ برای ایندکس، `sitemap.xml` را در Search Console ثبت کن.
- لحن متن‌ها: خودمانی و دوم‌شخص مفرد («تو»، «می‌شه/می‌ده»)، بدون جملات کلیشه‌ای؛ برای هماهنگی، «کسب‌وکار» و «مینی‌اپ» با نیم‌فاصله و افعال محاوره‌ای در کل سایت (صفحه اصلی، `nubio.ts`، ثبت‌نام، داشبورد، فوتر) یکدست شده‌اند.

## تصمیم‌های طراحی و موشن

- توکن‌های معنایی در `src/app/globals.css` (بنفش ملایم `#5b42ae`، کرم `#f4f2e8`، صورتی `#ff6fa5`، ink `#14112b`)؛ کنتراست AA برای متن‌ها و وضعیت‌ها.
- یک لحظه موشن هماهنگ در هر صفحه: ریویل هیرو با stagger (CSS keyframes، فقط transform/opacity)؛ تعویض مرحله ویزارد و تب‌ها ۲۲۰ms؛ دیالوگ ۲۰۰ms؛ فیدبک فشردن دکمه ۱۵۰ms با `scale(0.97)`.
- حرکت‌های hover فقط داخل `@media (hover: hover) and (pointer: fine)`؛ `prefers-reduced-motion` حرکت را حذف و فید را نگه می‌دارد.
- RTL کامل: `dir="rtl"` روی `html`، `dir="rtl"` روی Radix Tabs، ویژگی‌های منطقی Tailwind (`ps/pe/ms/me/start/end`).