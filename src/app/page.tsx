import Link from "next/link";
import { Check } from "lucide-react";
import { Ghost } from "@/components/ghost";
import { MiniAppDemo } from "@/components/mini-app-demo";
import { RequestButton } from "@/components/request-button";
import { ServiceCatalog } from "@/components/service-catalog";
import { ServiceIcon } from "@/components/service-icon";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/nubio";

const SPECIALTIES = ["اتوماسیون", "پاسخگویی هوشمند", "تولید محتوا", "فروش خودکار", "ایجنت دانشی", "دیده‌شدن در AI"];

const HERO_ROWS = [
  { title: "ایجنت دایرکت", meta: "۳ پیام · پاسخ داده شد", dot: "bg-primary" },
  { title: "مینی‌اپ تلگرامی", meta: "۱۲ سفارش امروز", dot: "bg-pink" },
  { title: "ایجنت حقوقی", meta: "آماده · ۲۴/۷", dot: "bg-[#e4c85a]" },
];

const STEPS = [
  {
    title: "خودتو معرفی کن",
    desc: "دو سوال ساده درباره نقش و چالشت — کمتر از ۲ دقیقه.",
  },
  {
    title: "پیشنهاد مخصوص تو",
    desc: "داشبوردت بر اساس جواب‌هایت چیده می‌شود، نه یه لیست عمومی.",
  },
  {
    title: "سرویس رو راه‌اندازی کنیم",
    desc: "سفارش می‌دی، ما طراحی و اجرا می‌کنیم — تو فقط نتیجه رو می‌بینی.",
  },
];

const PACKAGES = [
  {
    name: "شروع",
    sub: "برای امتحان کردن یه سرویس",
    features: ["انتخاب ۱ سرویس", "جلسه مشاوره ۳۰ دقیقه‌ای", "پشتیبانی داخل داشبورد"],
    subject: "پکیج شروع",
    featured: false,
  },
  {
    name: "رشد",
    sub: "برای کسب و کارهایی که می‌خوان جلو بزنن",
    features: ["انتخاب ۳ سرویس", "یک ایجنت سفارشی ساده", "داشبورد و گزارش هفتگی", "پشتیبانی ویژه"],
    subject: "پکیج رشد",
    featured: true,
  },
  {
    name: "همکاری کامل",
    sub: "وقتی می‌خوای کل عملیات رو واگذار کنی",
    features: ["تمام سرویس‌ها", "تیم و ایجنت اختصاصی", "استقرار، آموزش و تحویل", "قرارداد و برنامه ماهانه"],
    subject: "پکیج همکاری کامل",
    featured: false,
  },
];

export default function HomePage() {
  const featured = SERVICES.find((s) => s.id === "telegram")!;
  const rest = SERVICES.filter((s) => s.id !== "telegram" && s.id !== "custom");

  return (
    <div id="landingView">
      <SiteHeader />

      <main id="top">
        {/* Hero */}
        <section className="overflow-hidden">
          <div className="mx-auto grid w-full max-w-[1180px] items-center gap-12 px-4 pb-4 pt-12 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 lg:pt-20">
            <div className="max-w-[620px]">
              <span
                className="reveal inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-[0.8rem] font-semibold text-accent-foreground"
              >
                <span className="size-2 rounded-full bg-pink" aria-hidden="true" />
                آژانس هوش مصنوعی برای کسب و کار و کریتورها
              </span>
              <h1
                className="reveal isolate mt-5 text-[clamp(2.1rem,4vw,3.3rem)] font-black leading-[1.35] tracking-[-0.02em]"
                style={{ animationDelay: "70ms" }}
              >
                کارهای تکراریت رو بسپار،
                <br />
                <span className="relative inline-block text-primary">
                  با AI جلوتر برو.
                  <span
                    className="absolute inset-x-0 bottom-1 -z-10 h-3.5 rounded-md bg-pink/35"
                    aria-hidden="true"
                  />
                </span>
              </h1>
              <p
                className="reveal mt-4 max-w-[540px] text-[1.02rem] leading-[2] text-muted-foreground"
                style={{ animationDelay: "140ms" }}
              >
                از اتوماسیون کسب و کار و تولید محتوا تا مینی‌اپ تلگرامی و ایجنت مخصوص وکلا. یه تیم AI
                که هر کاری رو برات راه می‌اندازد — تو فقط بگو چی می‌خوای.
              </p>
              <div
                className="reveal mt-7 flex flex-wrap items-center gap-2"
                style={{ animationDelay: "210ms" }}
              >
                <Button asChild size="lg">
                  <Link href="/start">
                    اکانت من رو بساز
                    <span aria-hidden="true">←</span>
                  </Link>
                </Button>
                <a
                  href="#services"
                  className="inline-flex h-13 items-center rounded-xl px-3 text-[0.95rem] font-bold text-primary underline-offset-[6px] transition-colors duration-150 hover:text-primary-deep hover:underline"
                >
                  دیدن خدمات
                </a>
              </div>
              <ul
                className="reveal mt-7 flex flex-wrap gap-x-5 gap-y-1.5"
                style={{ animationDelay: "280ms" }}
              >
                {["ثبت نام در ۲ دقیقه", "بدون کارت بانکی", "پیشنهاد شخصی‌سازی‌شده"].map((t) => (
                  <li key={t} className="relative ps-3.5 text-[0.8rem] text-muted-foreground">
                    <span
                      className="absolute start-0.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-pink"
                      aria-hidden="true"
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="reveal relative mx-auto w-full max-w-[420px]"
              style={{ animationDelay: "160ms" }}
            >
              <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-[8px_8px_0_var(--primary)]">
                <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-[7px] bg-[#14112b] p-0.5">
                      <Ghost className="size-full" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[0.76rem] font-extrabold">ایجنت NUBIO</p>
                      <p className="text-[0.62rem] text-muted-foreground">۳ سرویس در حال کار</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-2.5 py-1 text-[0.62rem] font-bold text-foreground">
                    <i className="size-1.5 rounded-full bg-[#2fbf71]" aria-hidden="true" /> آنلاین
                  </span>
                </div>

                <div className="p-3">
                  <div className="relative flex h-[186px] items-end justify-center overflow-hidden rounded-2xl bg-[#14112b]">
                    <div
                      className="dot-grid pointer-events-none absolute inset-0 opacity-25"
                      aria-hidden="true"
                    />
                    <Ghost
                      mood="idle"
                      track
                      float
                      title="کرکتر NUBIO"
                      className="relative z-[1] h-[94%] w-auto"
                    />
                  </div>

                  <ul className="mt-2.5 grid gap-1.5">
                    {HERO_ROWS.map((row) => (
                      <li
                        key={row.title}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border bg-white px-3 py-2"
                      >
                        <span className="inline-flex min-w-0 items-center gap-2 text-[0.72rem] font-bold">
                          <i className={`size-1.5 shrink-0 rounded-full ${row.dot}`} aria-hidden="true" />
                          <span className="truncate">{row.title}</span>
                        </span>
                        <span className="shrink-0 text-[0.62rem] text-muted-foreground">{row.meta}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-14 flex w-full max-w-[1180px] flex-wrap items-center gap-x-6 gap-y-3 border-t border-border px-4 py-5 sm:px-6">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
              تخصص‌های ما
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {SPECIALTIES.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground"
                >
                  <span className="size-1.5 rounded-full bg-border" aria-hidden="true" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 bg-surface py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
            <div className="mb-10 grid gap-4 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-12">
              <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-black leading-[1.4] tracking-[-0.02em]">
                برای هر کار تکراری،
                <br />
                یه ایجنت داریم.
              </h2>
              <div>
                <p className="max-w-sm text-sm leading-8 text-muted-foreground">
                  سرویس‌ها رو تکی بگیر یا کنار هم بچین. هر چی خواستی، مستقیم از داشبوردت سفارش
                  می‌دی.
                </p>
                <a
                  href="#packages"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-primary underline-offset-[6px] transition-colors duration-150 hover:underline"
                >
                  دیدن پکیج‌ها
                  <span aria-hidden="true">←</span>
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <article className="lift-strong relative flex flex-col rounded-3xl border border-border border-primary bg-primary p-6 text-white sm:col-span-2 lg:row-span-2 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-6 lg:p-8">
                <div className="flex min-w-0 flex-col items-start">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[0.7rem] font-bold text-white">
                    پیشنهاد ویژه
                  </span>
                  <h3 className="mt-5 text-[clamp(1.6rem,2.6vw,2.2rem)] font-black leading-[1.4] lg:mt-6">
                    {featured.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.86rem] leading-8 text-white/85">
                    {featured.desc}
                  </p>
                  <span className="mt-5 rounded-full bg-white/15 px-3 py-1 text-[0.7rem] font-bold text-white">
                    {featured.tag}
                  </span>
                </div>
                <div className="mt-6 flex justify-start lg:mt-0 lg:justify-center">
                  <MiniAppDemo />
                </div>
              </article>

              {rest.map((s) => (
                <article
                  key={s.id}
                  className="lift flex min-h-[220px] flex-col rounded-3xl border border-border bg-white p-6"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary">
                    <ServiceIcon name={s.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold leading-8">{s.title}</h3>
                  <p className="mb-5 mt-1.5 flex-1 text-[0.82rem] leading-8 text-muted-foreground">
                    {s.desc}
                  </p>
                  <span className="w-fit rounded-full bg-accent px-3 py-1 text-[0.7rem] font-bold text-accent-foreground">
                    {s.tag}
                  </span>
                </article>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-ink p-6 text-white sm:px-8">
              <div>
                <strong className="block text-lg font-extrabold">چیزی تو لیست نبود؟</strong>
                <span className="text-sm text-white/65">
                  ایجنت سفارشی هم طراحی می‌کنیم؛ از ایده تا اجرا.
                </span>
              </div>
              <RequestButton subject="ساخت ایجنت سفارشی" variant="secondary">
                درخواست مشاوره
              </RequestButton>
            </div>
          </div>
        </section>

        {/* Service catalog */}
        <section id="catalog" className="scroll-mt-24 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
            <div className="mb-9 grid gap-4 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-12">
              <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-black leading-[1.4] tracking-[-0.02em]">
                یه دسته‌بندی برای هر نیاز
              </h2>
              <p className="max-w-sm text-sm leading-8 text-muted-foreground">
                از جواب دادن به دایرکت تا دیده شدن در پاسخ‌های هوش مصنوعی — هر سرویس رو تکی یا
                داخل پکیج بگیر.
              </p>
            </div>
            <ServiceCatalog />
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className="scroll-mt-24 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
            <div className="mx-auto mb-11 max-w-xl text-center">
              <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-black leading-[1.4] tracking-[-0.02em]">
                تکی بگیر یا پکیجی پیش برو
              </h2>
              <p className="mt-3 text-sm leading-8 text-muted-foreground">
                همه پکیج‌ها قابل شخصی‌سازی‌اند. بعد از ثبت نام، پیشنهادها بر اساس جواب‌های تو تنظیم
                می‌شوند.
              </p>
            </div>

            <div className="grid items-stretch gap-5 lg:grid-cols-3">
              {PACKAGES.map((p) => (
                <article
                  key={p.name}
                  className={
                    p.featured
                      ? "lift-strong relative flex flex-col rounded-3xl border border-ink bg-ink p-7 text-white shadow-[8px_8px_0_var(--accent)]"
                      : "lift flex flex-col rounded-3xl border border-border bg-white p-7"
                  }
                >
                  {p.featured && (
                    <span className="absolute -top-3 start-7 rounded-full bg-pink px-3.5 py-1 text-[0.7rem] font-bold text-ink">
                      پیشنهاد ما
                    </span>
                  )}
                  <div
                    className={
                      p.featured
                        ? "border-b border-white/15 pb-5"
                        : "border-b border-border pb-5"
                    }
                  >
                    <h3 className="text-2xl font-black leading-[1.5]">{p.name}</h3>
                    <p className={p.featured ? "mt-1 text-[0.82rem] text-white/65" : "mt-1 text-[0.82rem] text-muted-foreground"}>
                      {p.sub}
                    </p>
                  </div>
                  <ul className="mb-7 mt-5 flex flex-1 flex-col gap-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm leading-7">
                        <Check
                          className={p.featured ? "mt-1 size-4 shrink-0 text-pink" : "mt-1 size-4 shrink-0 text-primary"}
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <RequestButton
                    subject={p.subject}
                    variant={p.featured ? "secondary" : "outline"}
                    className="w-full"
                  >
                    درخواست این پکیج
                  </RequestButton>
                </article>
              ))}
            </div>
            <p className="mt-7 text-center text-xs text-muted-foreground">
              قیمت‌ها بعد از بررسی جزئیات کار اعلام می‌شود.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-24 bg-ink py-20 text-white md:py-28">
          <div className="mx-auto grid w-full max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-black leading-[1.4] tracking-[-0.02em]">
                سه قدم، از ثبت نام تا ایجنت آماده
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-8 text-white/65">
                کارمان ساده است: اول می‌فهمیم کی هستی و چی می‌خوای، بعد دقیقاً همان چیزی رو می‌سازیم
                که لازم داری.
              </p>
              <Button asChild variant="secondary" className="mt-7">
                <Link href="/start">همین الان شروع کن</Link>
              </Button>
            </div>
            <ol className="flex flex-col">
              {STEPS.map((s, i) => (
                <li
                  key={s.title}
                  className="flex gap-5 border-t border-white/15 py-6 last:border-b"
                >
                  <span className="h-fit rounded-lg bg-pink/10 px-2.5 py-1 text-sm font-black text-pink">
                    {["۰۱", "۰۲", "۰۳"][i]}
                  </span>
                  <div>
                    <strong className="block text-lg font-extrabold leading-8">{s.title}</strong>
                    <p className="mt-1 text-[0.83rem] leading-8 text-white/65">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
            <div className="relative flex flex-col items-start gap-6 overflow-hidden rounded-[2rem] bg-primary p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:gap-8 lg:p-14">
              <div className="dot-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
              <div className="relative z-10 max-w-xl">
                <h2 className="text-[clamp(1.7rem,3.2vw,2.6rem)] font-black leading-[1.35] tracking-[-0.02em]">
                  آماده‌ای؟ بیا اکانتت رو بسازیم.
                </h2>
                <p className="mt-3 text-sm leading-8 text-white/80">
                  بگو کریتوری یا صاحب کسب و کار — بقیه‌اش با ما.
                </p>
              </div>
              <Button asChild variant="secondary" size="lg" className="relative z-10 w-full lg:ms-auto lg:w-auto">
                <Link href="/start">شروع رایگان</Link>
              </Button>
              <span className="relative z-10 hidden size-[112px] shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 p-3 lg:flex">
                <Ghost mood="idle" className="size-full" />
              </span>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}