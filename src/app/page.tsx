import Link from "next/link";
import { Check } from "lucide-react";
import { DemoProjects } from "@/components/demo-projects";
import { Ghost } from "@/components/ghost";
import { HeroOrbit } from "@/components/hero-orbit";
import { SmartMatch } from "@/components/smart-match";
import { MiniAppDemo } from "@/components/mini-app-demo";
import { RequestButton } from "@/components/request-button";
import { ServiceCatalog } from "@/components/service-catalog";
import { ServiceIcon } from "@/components/service-icon";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/nubio";

const SPECIALTIES = [
  "اتوماسیون کسب‌وکار",
  "پاسخگویی هوشمند",
  "تولید محتوا",
  "فروش خودکار",
  "ایجنت دانشی",
  "دیده‌شدن در AI",
];

const STEPS = [
  {
    title: "خودت رو معرفی کن",
    desc: "دو سؤال کوتاه دربارهٔ نقش و چالش اصلیت؛ کمتر از دو دقیقه طول می‌کشه.",
  },
  {
    title: "پیشنهاد مخصوص تو",
    desc: "داشبوردت بر اساس همون جواب‌ها چیده می‌شه، نه یه لیست عمومی برای همه.",
  },
  {
    title: "سرویس رو بسازیم",
    desc: "درخواستت رو ثبت می‌کنی؛ طراحی و راه‌اندازی با ما، نتیجه رو همون اول می‌بینی.",
  },
];

const PACKAGES = [
  {
    name: "شروع",
    sub: "برای اینکه یه سرویس رو امتحان کنی",
    features: ["گزینش ۱ سرویس از کاتالوگ", "جلسهٔ مشاورهٔ ۳۰ دقیقه‌ای", "پشتیبانی داخل داشبورد"],
    subject: "پکیج شروع",
    featured: false,
  },
  {
    name: "رشد",
    sub: "برای کسب‌وکارهایی که می‌خوان سریع‌تر جلو بزنن",
    features: [
      "گزینش ۳ سرویس هماهنگ",
      "یک ایجنت سفارشی ساده",
      "داشبورد و گزارش هفتگی",
      "پشتیبانی ویژه",
    ],
    subject: "پکیج رشد",
    featured: true,
  },
  {
    name: "همکاری کامل",
    sub: "وقتی می‌خوای کل عملیات رو بسپاری",
    features: [
      "تمام سرویس‌های کاتالوگ",
      "تیم و ایجنت اختصاصی",
      "استقرار، آموزش و تحویل",
      "قرارداد و برنامهٔ ماهانه",
    ],
    subject: "پکیج همکاری کامل",
    featured: false,
  },
];

const FAQ = [
  {
    q: "آژانس هوش مصنوعی NUBIO دقیقاً چه کاری برام انجام می‌ده؟",
    a: "کارهای تکراری که وقت و انرژی می‌برن رو به ایجنت‌های هوشمند می‌سپاریم: جواب دادن به دایرکت و پیام‌ها، ثبت سفارش، پیگیری لید، تولید محتوا، گزارش گرفتن و… . هر سرویس رو می‌تونی تکی بگیری یا داخل پکیج.",
  },
  {
    q: "چقدر طول می‌کشه تا سرویسم آماده بشه؟",
    a: "سرویس‌های آماده مثل ایجنت پاسخگوی دایرکت معمولاً ظرف ۴۸ ساعت تا یک هفته راه می‌افتن. پروژه‌های اختصاصی مثل ایجنت حقوقی یا مینی‌اپ تلگرامی بسته به جزئیات، بین یک تا سه هفته زمان می‌برن.",
  },
  {
    q: "ایجنت هوشمند با ربات‌های معمولی چه فرقی داره؟",
    a: "ربات معمولی فقط به چند کلمهٔ کلیدی جواب می‌ده؛ ایجنت هوشمند از اسناد و اطلاعات خودت یاد می‌گیره، با لحن برندت حرف می‌زنه، گفت‌وگو رو ادامه می‌ده و آخرش به سیستم یا تیمت وصل می‌شه.",
  },
  {
    q: "برای شروع باید اطلاعات فنی داشته باشم؟",
    a: "نه. فقط از داشبورد به ما می‌گی چی می‌خوای؛ راه‌اندازی، اتصال به اینستاگرام یا تلگرام و تست هم بر عهدهٔ ماست.",
  },
  {
    q: "هزینه‌ها چطور حساب می‌شه؟",
    a: "هر سرویس قیمت پایهٔ خودش رو داره و پکیج‌ها به‌صرفه‌ترن. بعد از ثبت درخواست، جزئیات کار بررسی می‌شه و قیمت شفاف اعلام می‌شه — بدون هزینهٔ پنهان.",
  },
  {
    q: "اطلاعات و پیام‌های مشتری‌هام امن می‌مونه؟",
    a: "بله. دسترسی‌ها محدود و مرحله‌به‌مرحله تحویل داده می‌شه و اطلاعات حساس فقط داخل زیرساخت خودت یا زیرساخت اختصاصی پروژه پردازش می‌شه.",
  },
  {
    q: "اگه بعداً بخوام سرویس رو تغییر بدم چی؟",
    a: "ایجنت‌ها طوری طراحی می‌شن که قابل تغییر و توسعه باشن؛ با یه درخواست در داشبورد، رفتار، لحن یا قابلیت جدید اضافه می‌شه.",
  },
];

const SITE = "https://yeganomaly.github.io/nubio/";
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}#organization`,
      name: "NUBIO",
      url: SITE,
      logo: `${SITE}og.png`,
      description:
        "آژانس هوش مصنوعی NUBIO؛ اتوماسیون کسب‌وکار، ایجنت‌های هوشمند، مینی‌اپ تلگرامی و تولید محتوا برای کسب‌وکارها و کریتورها.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}#website`,
      url: SITE,
      name: "NUBIO",
      inLanguage: "fa-IR",
      publisher: { "@id": `${SITE}#organization` },
    },
    {
      "@type": "ItemList",
      name: "خدمات آژانس هوش مصنوعی NUBIO",
      itemListElement: SERVICES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name: s.title,
          description: s.desc,
          provider: { "@id": `${SITE}#organization` },
          areaServed: "IR",
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}#faq`,
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function HomePage() {
  const featured = SERVICES.find((s) => s.id === "telegram")!;
  const rest = SERVICES.filter((s) => s.id !== "telegram" && s.id !== "custom");

  return (
    <div id="landingView">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <SiteHeader />

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden bg-primary text-white">
          <div
            className="dot-grid pointer-events-none absolute inset-0 opacity-25"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-10 px-4 pb-2 pt-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pt-14">
            <div className="max-w-[620px]">
              <span className="reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[0.8rem] font-semibold text-white">
                <span className="size-2 rounded-full bg-pink" aria-hidden="true" />
                آژانس هوش مصنوعی برای کسب‌وکارها و کریتورها
              </span>
              <h1
                className="reveal isolate mt-5 text-[clamp(2.1rem,4vw,3.3rem)] font-black leading-[1.35] tracking-[-0.02em] text-white"
                style={{ animationDelay: "70ms" }}
              >
                کارهای تکراریت رو بسپار،
                <br />
                <span className="relative inline-block">
                  با AI جلوتر برو.
                  <span
                    className="absolute inset-x-0 bottom-1 -z-10 h-3.5 rounded-md bg-pink/60"
                    aria-hidden="true"
                  />
                </span>
              </h1>
              <p
                className="reveal mt-4 max-w-[540px] text-[1.02rem] leading-[2] text-white/75"
                style={{ animationDelay: "140ms" }}
              >
                از اتوماسیون کسب‌وکار و ایجنت پاسخگوی دایرکت تا مینی‌اپ تلگرامی، تولید محتوا و ایجنت
                مخصوص وکلا — NUBIO کارهای تکراری رو هوشمند می‌کنه تا تو روی خودت و فروشت تمرکز کنی.
              </p>
              <div
                className="reveal mt-7 flex flex-wrap items-center gap-2"
                style={{ animationDelay: "210ms" }}
              >
                <Button asChild size="lg" variant="secondary">
                  <Link href="/start">
                    اکانت من رو بساز
                    <span aria-hidden="true">←</span>
                  </Link>
                </Button>
                <a
                  href="#services"
                  className="inline-flex h-13 items-center rounded-xl px-3 text-[0.95rem] font-bold text-white underline-offset-[6px] transition-colors duration-150 hover:text-[#ffd6e6] hover:underline"
                >
                  دیدن خدمات
                </a>
              </div>
              <ul
                className="reveal mt-7 flex flex-wrap gap-x-5 gap-y-1.5"
                style={{ animationDelay: "280ms" }}
              >
                {["ثبت‌نام در دو دقیقه", "بدون کارت بانکی", "پیشنهاد مخصوص خودت"].map((t) => (
                  <li key={t} className="relative ps-3.5 text-[0.8rem] text-white/70">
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
              className="reveal relative mx-auto w-[94%] max-w-[480px] sm:w-full"
              style={{ animationDelay: "160ms" }}
            >
              <HeroOrbit />
            </div>
          </div>

          <div className="relative mx-auto mt-6 flex w-full max-w-[1180px] flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 px-4 py-5 sm:px-6">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
              تخصص‌های ما
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {SPECIALTIES.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/75"
                >
                  <span className="size-1.5 rounded-full bg-white/35" aria-hidden="true" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Smart match */}
        <section id="match" className="scroll-mt-24 py-16 md:py-20">
          <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
            <div className="mb-8 grid gap-4 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-12">
              <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-black leading-[1.4] tracking-[-0.02em]">
                راهکارت رو پیدا کن
              </h2>
              <p className="max-w-sm text-sm leading-8 text-muted-foreground">
                جواب دو سؤال کوتاه، سه سرویس مناسب رو پیش روت می‌ذاره؛ لازم نیست بین ۵۸ گزینه
                بگردی.
              </p>
            </div>
            <SmartMatch />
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
                  سرویس‌ها رو تکی بگیر یا با هم بچین. از داشبورد سفارش می‌دی، ما راه‌اندازی
                  می‌کنیم و نتیجه رو می‌بینی.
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
                <strong className="block text-lg font-extrabold">سرویست تو لیست نبود؟</strong>
                <span className="text-sm text-white/65">
                  هر ایده‌ای که داری رو به یه ایجنت سفارشی تبدیل می‌کنیم؛ از ایده تا اجرا.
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
                هر نیازی، دسته‌بندی خودش رو داره
              </h2>
              <p className="max-w-sm text-sm leading-8 text-muted-foreground">
                از جواب دادن به دایرکت و اتوماسیون تا ایجنت حقوقی و دیده‌شدن در پاسخ‌های هوش
                مصنوعی؛ هر سرویس رو تکی بردار یا داخل پکیج بذار.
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
                همهٔ پکیج‌ها بر اساس کار خودت تنظیم می‌شن. بعد از ثبت‌نام، پیشنهادها رو با جواب‌های
                تو هماهنگ می‌کنیم.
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
            <p className="mt-7 text-center text-xs leading-6 text-muted-foreground">
              قیمت نهایی بعد از بررسی جزئیات کار اعلام می‌شه؛ بدون هزینهٔ پنهان.
              <br />
              هر پکیج دو مسیر داره: پکیج آماده با محدودهٔ مشخص، یا راهکار اختصاصی که بر اساس نیاز و
              بودجهٔ خودت ساخته می‌شه.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-24 bg-ink py-20 text-white md:py-28">
          <div className="mx-auto grid w-full max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-black leading-[1.4] tracking-[-0.02em]">
                سه قدم تا ایجنت آماده
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-8 text-white/65">
                اول می‌فهمیم کی هستی و دقیقاً چی لازم داری؛ بعد همون رو می‌سازیم — نه بیشتر، نه
                کمتر.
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

        {/* Demo projects */}
        <section id="demos" className="scroll-mt-24 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
            <div className="mb-10 grid gap-4 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-12">
              <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-black leading-[1.4] tracking-[-0.02em]">
                نمونه‌کارهای نمایشی
              </h2>
              <p className="max-w-sm text-sm leading-8 text-muted-foreground">
                سه سناریوی پرتکرار از کسب‌وکارها و کریتورها؛ ببین هر راهکار از چالش تا نتیجه چطور
                کار می‌کنه.
              </p>
            </div>
            <DemoProjects />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 bg-surface py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
            <div className="mb-10 grid gap-4 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-12">
              <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-black leading-[1.4] tracking-[-0.02em]">
                سؤال‌های پرتکرار
              </h2>
              <p className="max-w-sm text-sm leading-8 text-muted-foreground">
                اگه جوابت اینجا نبود، از دکمهٔ «درخواست مشاوره» بپرس؛ سریع جواب می‌گیری.
              </p>
            </div>

            <div className="grid gap-3">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-border bg-white px-5 py-4 open:border-primary"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.95rem] font-extrabold leading-8 [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span
                      className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-lg font-bold leading-none text-primary transition-transform duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 max-w-3xl text-[0.86rem] leading-8 text-muted-foreground">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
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
                  بگو کریتوری یا صاحب کسب‌وکار؛ بقیه‌اش با ما.
                </p>
              </div>
              <Button asChild variant="secondary" size="lg" className="relative z-10 w-full lg:ms-auto lg:w-auto">
                <Link href="/start">شروع رایگان</Link>
              </Button>
              <Ghost
                mood="happy"
                className="relative z-10 hidden size-[144px] shrink-0 -rotate-6 lg:block"
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}