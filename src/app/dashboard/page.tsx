"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Inbox,
  Layers,
  LayoutGrid,
  LogOut,
  Settings,
} from "lucide-react";
import { toast } from "sonner";
import { Brand } from "@/components/brand";
import { RequestButton } from "@/components/request-button";
import { ServiceIcon } from "@/components/service-icon";
import { useSite } from "@/components/site-provider";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  faNum,
  QUESTIONS,
  recommend,
  ROLE_LABEL,
  SERVICES,
  toolsFor,
  type Checks,
} from "@/lib/nubio";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Tab = "overview" | "services" | "orders" | "settings";

const NAV: { value: Tab; label: string; Icon: typeof LayoutGrid }[] = [
  { value: "overview", label: "خلاصه", Icon: LayoutGrid },
  { value: "services", label: "همه خدمات", Icon: Layers },
  { value: "orders", label: "درخواست‌های من", Icon: Inbox },
  { value: "settings", label: "تنظیمات", Icon: Settings },
];

const TAB_LABEL: Record<Tab, string> = {
  overview: "خلاصه",
  services: "همه خدمات",
  orders: "درخواست‌های من",
  settings: "تنظیمات",
};

export default function DashboardPage() {
  const router = useRouter();
  const {
    hydrated,
    profile,
    orders,
    checks,
    setCheck,
    logout,
    resetAccount,
    openRequest,
  } = useSite();
  const [tab, setTab] = React.useState<Tab>("overview");

  React.useEffect(() => {
    if (hydrated && !profile) router.replace("/start");
  }, [hydrated, profile, router]);

  if (!hydrated || !profile) {
    return (
      <div className="grid min-h-screen place-items-center bg-surface">
        <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <span className="size-2 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
          در حال باز کردن داشبورد…
        </p>
      </div>
    );
  }

  const a = profile.answers ?? {};
  const recs = recommend(profile);
  const tools = toolsFor(profile);
  const questions = QUESTIONS[profile.role];

  const checklist: { key: keyof Checks; label: string; locked: boolean }[] = [
    { key: "account", label: "اکانتت ساخته شد", locked: true },
    { key: "answers", label: "نقش و چالشت مشخص شد", locked: true },
    { key: "review", label: "پیشنهادها رو بررسی کردی", locked: false },
    { key: "request", label: "اولین درخواستت رو دادی", locked: false },
  ];
  const doneCount = checklist.filter((c) => checks[c.key]).length;

  function handleTab(next: string) {
    const t = next as Tab;
    setTab(t);
    if (t === "services" && !checks.review) setCheck("review", true);
  }

  function handleLogout() {
    logout();
    toast("از اکانتت خارج شدی. می‌تونی دوباره وارد شی.");
    router.push("/");
  }

  function handleReset() {
    resetAccount();
    toast("اکانت و اطلاعاتش پاک شد.");
    router.push("/start");
  }

  function handleNext() {
    if (!checks.review) setCheck("review", true);
    openRequest(recs[0].title);
  }

  const greeting =
    profile.role === "creator"
      ? `ابزارهای مخصوص کریتورها رو برات چیدیم. پلتفرم اصلیت: ${a.platform ?? "—"} — از همین‌جا شروع کن.`
      : `داشبوردت بر اساس حوزه «${a.field ?? "کسب و کارت"}» تنظیم شد. هر سرویسی خواستی، یه کلیک فاصله است.`;

  return (
    <Tabs
      dir="rtl"
      value={tab}
      onValueChange={handleTab}
      className="min-h-screen bg-surface lg:grid lg:grid-cols-[260px_1fr]"
    >
      <aside className="flex flex-col gap-6 border-b border-border bg-white p-3 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-e lg:p-4 lg:py-5">
        <Brand small className="hidden px-2 lg:inline-flex" />
        <TabsList
          style={{ height: "auto" }}
          className="no-scrollbar flex w-full flex-wrap items-center gap-1 rounded-none bg-transparent p-0 lg:flex-col lg:items-stretch"
        >
          {NAV.map((item) => (
            <TabsTrigger
              key={item.value}
              value={item.value}
              className="group h-11 flex-none justify-start gap-2.5 rounded-xl px-3 text-[0.84rem] font-semibold text-muted-foreground transition-colors duration-150 hover:bg-accent/60 hover:text-foreground data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-none lg:w-full"
            >
              <item.Icon className="size-4" aria-hidden="true" />
              <span>{item.label}</span>
              {item.value === "orders" && (
                <span className="ms-auto rounded-full bg-muted px-2 py-0.5 text-[0.68rem] font-bold text-muted-foreground group-data-[state=active]:bg-primary group-data-[state=active]:text-white">
                  {faNum(orders.length)}
                </span>
              )}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-auto hidden rounded-2xl border border-border bg-surface p-4 text-center lg:block">
          <Image
            src={`${base}/mascot.jpeg`}
            alt=""
            width={128}
            height={128}
            className="mx-auto mb-2.5 size-16 rounded-2xl object-cover object-[center_22%]"
          />
          <p className="mb-3 text-[0.78rem] leading-7 text-muted-foreground">
            گیر کردی؟ یه پیغام بده، خودمون جلوش می‌ایم.
          </p>
          <Button
            size="sm"
            variant="secondary"
            className="w-full"
            onClick={() => openRequest("کمک و مشاوره عمومی")}
          >
            پیام بده
          </Button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-3 border-b border-border bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Brand small className="lg:hidden" />
            <span className="hidden truncate text-sm text-muted-foreground lg:inline">
              داشبورد / <b className="font-bold text-foreground">{TAB_LABEL[tab]}</b>
            </span>
            <span className="truncate text-sm font-bold lg:hidden">{TAB_LABEL[tab]}</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="hidden rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground sm:inline">
              {ROLE_LABEL[profile.role]}
            </span>
            <span className="block size-9 overflow-hidden rounded-full bg-primary ring-2 ring-white outline outline-1 outline-border">
              <Image
                src={`${base}/mascot.jpeg`}
                alt=""
                width={72}
                height={72}
                className="size-full object-cover object-[center_20%]"
              />
            </span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">خروج</span>
            </Button>
          </div>
        </header>

        <div className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {/* Overview */}
          <TabsContent value="overview" className="step-swap mt-0">
            <div className="flex items-center justify-between gap-5 rounded-3xl border border-border bg-white p-6 sm:p-7">
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                  داشبورد شخصی
                </span>
                <h1 className="mt-3 text-[clamp(1.35rem,2.4vw,1.75rem)] font-black leading-[1.5] tracking-[-0.02em]">
                  سلام {profile.name}، خوش اومدی!
                </h1>
                <p className="mt-1 max-w-xl text-[0.84rem] leading-8 text-muted-foreground">
                  {greeting}
                </p>
              </div>
              <Image
                src={`${base}/mascot.jpeg`}
                alt=""
                width={168}
                height={168}
                className="hidden size-[84px] shrink-0 -rotate-4 rounded-[1.25rem] object-cover object-[center_22%] sm:block"
              />
            </div>

            <div className="mt-5 rounded-3xl border border-border bg-white p-5 sm:p-6">
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <h2 className="text-[1.05rem] font-extrabold leading-8">پیشنهاد مخصوص تو</h2>
                <span className="text-xs text-muted-foreground">بر اساس جواب‌های همین امروزت</span>
              </div>
              <div className="grid gap-3.5 md:grid-cols-3">
                {recs.map((s, i) => (
                  <article
                    key={s.id}
                    className={
                      i === 0
                        ? "flex flex-col gap-1.5 rounded-2xl border border-primary bg-primary p-5 text-white"
                        : "flex flex-col gap-1.5 rounded-2xl border border-border bg-surface p-5"
                    }
                  >
                    <span
                      className={
                        i === 0
                          ? "mb-1.5 grid size-10 place-items-center rounded-xl bg-white/15 text-white"
                          : "mb-1.5 grid size-10 place-items-center rounded-xl bg-accent text-primary"
                      }
                    >
                      <ServiceIcon name={s.icon} className="size-[1.1rem]" />
                    </span>
                    {i === 0 && (
                      <span className="text-[0.68rem] font-bold text-secondary">
                        اولین پیشنهاد برات
                      </span>
                    )}
                    <h3 className="text-[0.98rem] font-extrabold leading-8">{s.title}</h3>
                    <p
                      className={
                        i === 0
                          ? "mb-3 flex-1 text-[0.8rem] leading-8 text-white/85"
                          : "mb-3 flex-1 text-[0.8rem] leading-8 text-muted-foreground"
                      }
                    >
                      {s.desc}
                    </p>
                    <RequestButton
                      subject={s.title}
                      size="sm"
                      variant={i === 0 ? "secondary" : "default"}
                      className="self-start"
                    >
                      درخواست می‌دم
                    </RequestButton>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-3xl border border-border bg-white p-5 sm:p-6">
                <div className="mb-4 flex items-baseline justify-between gap-3">
                  <h2 className="text-[1.05rem] font-extrabold leading-8">ابزارهای تو</h2>
                  <span className="text-xs text-muted-foreground">دسترسی سریع</span>
                </div>
                <div className="flex flex-col gap-2">
                  {tools.map((t) => (
                    <div
                      key={t.title}
                      className="flex items-center gap-3 rounded-2xl border border-border bg-white p-3.5 transition-colors duration-150 hover:border-primary hover:bg-accent/40"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                        <ServiceIcon name={t.icon} className="size-[1.1rem]" />
                      </span>
                      <div className="min-w-0">
                        <strong className="block text-[0.84rem] font-bold leading-7">
                          {t.title}
                        </strong>
                        <small className="block text-[0.72rem] leading-6 text-muted-foreground">
                          {t.desc}
                        </small>
                      </div>
                      <RequestButton
                        subject={t.title}
                        variant="outline"
                        size="sm"
                        className="ms-auto shrink-0"
                      >
                        سفارش
                      </RequestButton>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-white p-5 sm:p-6">
                <div className="mb-4 flex items-baseline justify-between gap-3">
                  <h2 className="text-[1.05rem] font-extrabold leading-8">قدم‌های اولیه</h2>
                  <span className="text-xs text-muted-foreground">
                    {faNum(doneCount)} از {faNum(checklist.length)}
                  </span>
                </div>
                <div className="flex flex-col gap-3.5 pt-1">
                  {checklist.map((c) => (
                    <label
                      key={c.key}
                      htmlFor={`check-${c.key}`}
                      className="flex cursor-pointer items-start gap-3 text-[0.84rem] leading-7 text-muted-foreground"
                    >
                      <Checkbox
                        id={`check-${c.key}`}
                        checked={!!checks[c.key]}
                        disabled={c.locked}
                        onCheckedChange={(v) => setCheck(c.key, Boolean(v))}
                        className="mt-0.5 size-5 rounded-md border-[1.5px] border-input"
                      />
                      <span className={checks[c.key] ? "text-foreground" : undefined}>
                        {c.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-ink p-6 text-white sm:px-8">
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-secondary">
                  قدم بعدی تو
                </span>
                <h2 className="mt-2 text-[1.08rem] font-extrabold leading-8">
                  شروع کن با: {recs[0].title}
                </h2>
                <p className="mt-0.5 max-w-xl text-[0.82rem] leading-8 text-white/65">
                  {recs[0].desc}
                </p>
              </div>
              <Button variant="secondary" onClick={handleNext}>
                درخواست می‌دم
                <ArrowLeft className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </TabsContent>

          {/* Services */}
          <TabsContent value="services" className="step-swap mt-0">
            <div className="mb-6">
              <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                کاتالوگ
              </span>
              <h1 className="mt-3 text-[clamp(1.5rem,2.8vw,1.9rem)] font-black leading-[1.4] tracking-[-0.02em]">
                همه خدمات
              </h1>
              <p className="mt-1 text-sm leading-8 text-muted-foreground">
                تکی یا پکیجی — هر کدوم رو که خواستی، مستقیم از همین‌جا سفارش بده.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {SERVICES.map((s) => (
                <article
                  key={s.id}
                  className="lift flex min-h-[210px] flex-col rounded-3xl border border-border bg-white p-5 sm:p-6"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary">
                    <ServiceIcon name={s.icon} className="size-5" />
                  </span>
                  <h2 className="mt-4 text-[1rem] font-extrabold leading-8">{s.title}</h2>
                  <p className="mb-4 mt-1 flex-1 text-[0.8rem] leading-8 text-muted-foreground">
                    {s.desc}
                  </p>
                  <RequestButton subject={s.title} variant="outline" size="sm" className="self-start">
                    درخواست سرویس
                  </RequestButton>
                </article>
              ))}
            </div>
          </TabsContent>

          {/* Orders */}
          <TabsContent value="orders" className="step-swap mt-0">
            <div className="mb-6">
              <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                پیگیری
              </span>
              <h1 className="mt-3 text-[clamp(1.5rem,2.8vw,1.9rem)] font-black leading-[1.4] tracking-[-0.02em]">
                درخواست‌های من
              </h1>
              <p className="mt-1 text-sm leading-8 text-muted-foreground">
                هر درخواستی که ثبت می‌کنی، اینجا می‌ماند تا پیگیرش باشی.
              </p>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-input bg-white px-6 py-14 text-center">
                <Image
                  src={`${base}/mascot.jpeg`}
                  alt=""
                  width={176}
                  height={176}
                  className="mx-auto mb-4 size-[88px] rounded-[1.25rem] object-cover object-[center_22%]"
                />
                <h2 className="text-[1.05rem] font-extrabold leading-8">هنوز درخواستی نداری</h2>
                <p className="mx-auto mt-1 max-w-sm text-[0.84rem] leading-8 text-muted-foreground">
                  از تب «همه خدمات» یه سرویس انتخاب کن، اولین درخواستت همین‌جا می‌ماند.
                </p>
                <Button className="mt-4" onClick={() => handleTab("services")}>
                  دیدن خدمات
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {orders.map((o) => (
                  <article
                    key={o.id}
                    className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-border bg-white p-5"
                  >
                    <div className="min-w-0">
                      <h2 className="text-[0.98rem] font-extrabold leading-8">{o.subject}</h2>
                      <p className="text-[0.8rem] leading-8 text-muted-foreground">
                        {o.desc || "جزئیات بیشتری ثبت نشده است."}
                      </p>
                      <p className="mt-1 text-[0.72rem] leading-6 text-muted-foreground">
                        {o.date} · {o.contact}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#fff3d8] px-3 py-1 text-[0.68rem] font-bold text-[#946400]">
                      در انتظار بررسی
                    </span>
                  </article>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings" className="step-swap mt-0">
            <div className="mb-6">
              <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                حساب
              </span>
              <h1 className="mt-3 text-[clamp(1.5rem,2.8vw,1.9rem)] font-black leading-[1.4] tracking-[-0.02em]">
                تنظیمات
              </h1>
              <p className="mt-1 text-sm leading-8 text-muted-foreground">
                اطلاعاتی که موقع ثبت نام دادی، اینجاست.
              </p>
            </div>

            <div className="max-w-2xl rounded-3xl border border-border bg-white p-5 sm:p-7">
              {[
                { label: "نام", value: profile.name },
                { label: "ایمیل", value: profile.email, ltr: true },
                { label: "نقش", value: ROLE_LABEL[profile.role] },
                ...questions.map((q) => ({
                  label: q.title,
                  value: a[q.id] ?? "—",
                  ltr: false,
                })),
                { label: "تعداد درخواست‌ها", value: faNum(orders.length), ltr: false },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-5 border-b border-dashed border-border py-3.5 text-sm last:border-b-0"
                >
                  <span className="text-muted-foreground">{row.label}</span>
                  <b className="text-end font-bold" dir={row.ltr ? "ltr" : undefined}>
                    {row.value}
                  </b>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Button variant="outline" onClick={() => router.push("/start")}>
                ویرایش جواب‌ها
              </Button>
              <Button variant="ghost" onClick={handleReset}>
                پاک کردن اکانت
              </Button>
            </div>
          </TabsContent>
        </div>
      </div>
    </Tabs>
  );
}
