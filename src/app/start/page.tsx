"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Clapperboard, Store, X } from "lucide-react";
import { toast } from "sonner";
import { Brand } from "@/components/brand";
import { Ghost } from "@/components/ghost";
import { useSite } from "@/components/site-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  faNum,
  QUESTIONS,
  ROLE_LABEL,
  type Profile,
  type Role,
} from "@/lib/nubio";

const STEPS = [
  { n: 1, label: "نقش تو" },
  { n: 2, label: "جزئیات" },
  { n: 3, label: "اکانت" },
];

const ROLES: {
  id: Role;
  label: string;
  desc: string;
  Icon: typeof Store;
}[] = [
  {
    id: "creator",
    label: "کریتور / اینفلوئنسر",
    desc: "تولید محتوا، رشد پیج و مدیریت همکاری‌ها",
    Icon: Clapperboard,
  },
  {
    id: "business",
    label: "صاحب کسب و کار",
    desc: "فروش، اتوماسیون و رشد برندت",
    Icon: Store,
  },
];

function TopBar({ step }: { step: number }) {
  return (
    <header className="border-b border-border bg-white">
      <div className="mx-auto flex h-[72px] w-full max-w-[1180px] items-center justify-between gap-3 px-4 sm:px-6">
        <Brand />
        <ol aria-label="مراحل ثبت نام" className="flex items-center gap-2 sm:gap-3">
          {STEPS.map((s, i) => {
            const done = s.n < step;
            const active = s.n === step;
            return (
              <React.Fragment key={s.n}>
                {i > 0 && <li aria-hidden="true" className="h-0.5 w-3 bg-border sm:w-8" />}
                <li className="flex items-center gap-2" aria-current={active ? "step" : undefined}>
                  <span
                    className={
                      active
                        ? "grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-white"
                        : done
                          ? "grid size-7 place-items-center rounded-full bg-accent text-xs font-bold text-primary"
                          : "grid size-7 place-items-center rounded-full border border-border bg-white text-xs font-bold text-muted-foreground"
                    }
                  >
                    {done ? <Check className="size-3.5" strokeWidth={3} /> : faNum(s.n)}
                  </span>
                  <span
                    className={
                      active
                        ? "hidden text-[0.8rem] font-bold text-foreground sm:inline"
                        : "hidden text-[0.8rem] font-semibold text-muted-foreground sm:inline"
                    }
                  >
                    {s.label}
                  </span>
                </li>
              </React.Fragment>
            );
          })}
        </ol>
        <Link
          href="/"
          aria-label="بستن ثبت نام"
          className="grid size-11 place-items-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-accent-foreground"
        >
          <X className="size-5" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

export default function StartPage() {
  const { hydrated, profile } = useSite();

  if (!hydrated) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <TopBar step={1} />
        <div className="flex flex-1 items-start justify-center px-4 py-8 sm:py-12">
          <div className="panel-shadow w-full max-w-[760px] rounded-[2rem] border border-border bg-white p-6 sm:p-10 md:p-12">
            <p className="text-sm text-muted-foreground">در حال آماده‌سازی…</p>
          </div>
        </div>
      </div>
    );
  }

  return <StartWizard initialProfile={profile} />;
}

function StartWizard({ initialProfile }: { initialProfile: Profile | null }) {
  const router = useRouter();
  const { saveProfile } = useSite();

  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [role, setRole] = React.useState<Role | null>(initialProfile?.role ?? null);
  const [answers, setAnswers] = React.useState<Record<string, string>>(
    initialProfile?.answers ? { ...initialProfile.answers } : {}
  );
  const [name, setName] = React.useState(initialProfile?.name ?? "");
  const [email, setEmail] = React.useState(initialProfile?.email ?? "");
  const [errors, setErrors] = React.useState<{ name?: string; email?: string }>({});

  const questions = role ? QUESTIONS[role] : [];
  const step2Ready = !!role && questions.every((q) => !!answers[q.id]);

  function chooseRole(next: Role) {
    if (next !== role) setAnswers({});
    setRole(next);
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};
    if (!name.trim()) nextErrors.name = "لطفاً نامت رو وارد کن.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) nextErrors.email = "ایمیل معتبر وارد کن.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length || !role) return;

    const next: Profile = {
      name: name.trim(),
      email: email.trim(),
      role,
      answers: { ...answers },
      createdAt: initialProfile?.createdAt ?? new Date().toISOString(),
    };
    saveProfile(next);
    toast.success(`اکانتت آماده است، ${next.name}!`);
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar step={step} />

      <main className="flex flex-1 items-start justify-center px-4 py-8 sm:py-12">
        <div className="panel-shadow relative w-full max-w-[760px] rounded-[2rem] border border-border bg-white p-6 sm:p-10 md:p-12">
          <span className="absolute -top-[46px] start-8 hidden size-[84px] items-center justify-center rounded-2xl bg-[#14112b] p-2.5 shadow-[5px_5px_0_rgba(20,17,43,0.14)] sm:flex">
            <Ghost
              key={step}
              mood={step === 1 ? "idle" : step === 2 ? "think" : "happy"}
              className="size-full"
            />
          </span>
          {/* Step 1 */}
          {step === 1 && (
            <section key="step-1" className="step-swap">
              <span className="inline-block rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-accent-foreground">
                قدم اول
              </span>
              <h1 className="mt-4 text-[clamp(1.6rem,3vw,2.1rem)] font-black leading-[1.4] tracking-[-0.02em]">
                اول بگو تو کی هستی؟
              </h1>
              <p className="mt-2 text-sm leading-8 text-muted-foreground">
                دو سوال ساده می‌پرسیم، بعد داشبوردی می‌سازیم مال خودت.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {ROLES.map((r) => {
                  const selected = role === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => chooseRole(r.id)}
                      className={
                        selected
                          ? "relative flex min-h-[190px] flex-col items-start gap-1.5 rounded-2xl border-[1.5px] border-primary bg-accent/60 p-5 text-start shadow-[5px_5px_0_var(--primary)] transition-[border-color,background-color,box-shadow,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.99]"
                          : "relative flex min-h-[190px] flex-col items-start gap-1.5 rounded-2xl border-[1.5px] border-border bg-white p-5 text-start transition-[border-color,background-color,box-shadow,transform] duration-150 ease-[var(--ease-out)] hover:border-input active:scale-[0.99]"
                      }
                    >
                      <span
                        className={
                          selected
                            ? "mb-2 grid size-12 place-items-center rounded-xl bg-primary text-white"
                            : "mb-2 grid size-12 place-items-center rounded-xl bg-accent text-primary"
                        }
                      >
                        <r.Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="text-[1.05rem] font-extrabold leading-8">{r.label}</span>
                      <span className="text-[0.83rem] leading-7 text-muted-foreground">
                        {r.desc}
                      </span>
                      {selected && (
                        <span className="absolute end-4 top-4 grid size-6 place-items-center rounded-full bg-primary text-white">
                          <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-between gap-3">
                <span />
                <Button size="lg" disabled={!role} onClick={() => setStep(2)}>
                  ادامه
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </section>
          )}

          {/* Step 2 */}
          {step === 2 && role && (
            <section key="step-2" className="step-swap">
              <span className="inline-block rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-accent-foreground">
                قدم دوم
              </span>
              <h1 className="mt-4 text-[clamp(1.6rem,3vw,2.1rem)] font-black leading-[1.4] tracking-[-0.02em]">
                یه کم جزئیات دیگه
              </h1>
              <p className="mt-2 text-sm leading-8 text-muted-foreground">
                این‌ها رو می‌پرسیم تا پیشنهادهای داخل داشبوردت دقیقاً مال تو باشد.
              </p>

              <div className="mt-8 flex flex-col">
                {questions.map((q, idx) => (
                  <div
                    key={q.id}
                    className={idx > 0 ? "mt-6 border-t border-dashed border-border pt-6" : ""}
                  >
                    <h2 className="text-[1.02rem] font-extrabold leading-8">{q.title}</h2>
                    <p className="mb-3 text-xs text-muted-foreground">{q.hint}</p>
                    <div className="flex flex-wrap gap-2" role="group" aria-label={q.title}>
                      {q.options.map((opt) => {
                        const selected = answers[q.id] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                            className={
                              selected
                                ? "min-h-11 rounded-full border-[1.5px] border-primary bg-primary px-4 text-[0.84rem] font-semibold text-white transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
                                : "min-h-11 rounded-full border-[1.5px] border-border bg-white px-4 text-[0.84rem] font-semibold text-foreground transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] hover:border-primary hover:text-primary active:scale-[0.97]"
                            }
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between gap-3">
                <Button variant="ghost" onClick={() => setStep(1)}>
                  بازگشت
                </Button>
                <Button size="lg" disabled={!step2Ready} onClick={() => setStep(3)}>
                  ادامه
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </section>
          )}

          {/* Step 3 */}
          {step === 3 && role && (
            <section key="step-3" className="step-swap">
              <span className="inline-block rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-accent-foreground">
                قدم سوم
              </span>
              <h1 className="mt-4 text-[clamp(1.6rem,3vw,2.1rem)] font-black leading-[1.4] tracking-[-0.02em]">
                اکانتت رو بساز
              </h1>
              <p className="mt-2 text-sm leading-8 text-muted-foreground">
                یه نام و ایمیل، و تمام. اطلاعاتت فقط روی همین دستگاه ذخیره می‌شود.
              </p>

              <form onSubmit={submit} noValidate className="mt-8">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="userName" className="font-bold">
                    چطور صدات کنیم؟
                  </Label>
                  <Input
                    id="userName"
                    autoComplete="name"
                    placeholder="مثلاً یگانه"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "nameError" : undefined}
                  />
                  {errors.name && (
                    <p id="nameError" className="text-xs text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  <Label htmlFor="userEmail" className="font-bold">
                    ایمیل (برای یادآوری)
                  </Label>
                  <Input
                    id="userEmail"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "emailError" : undefined}
                  />
                  {errors.email && (
                    <p id="emailError" className="text-xs text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="mt-6 rounded-2xl border border-dashed border-input bg-surface px-5 py-4">
                  <h2 className="mb-1 text-xs font-extrabold text-primary">خلاصه‌ای که پس زدی</h2>
                  <p className="text-[0.82rem] leading-8 text-muted-foreground">
                    <b className="text-foreground">نقش:</b> {ROLE_LABEL[role]}
                  </p>
                  {questions.map((q) => (
                    <p key={q.id} className="text-[0.82rem] leading-8 text-muted-foreground">
                      <b className="text-foreground">{q.title}</b> {answers[q.id]}
                    </p>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between gap-3">
                  <Button type="button" variant="ghost" onClick={() => setStep(2)}>
                    بازگشت
                  </Button>
                  <Button type="submit" size="lg">
                    ساخت اکانت و ورود به داشبورد
                    <ArrowLeft className="size-4" aria-hidden="true" />
                  </Button>
                </div>
                <p className="mt-3 text-center text-[0.72rem] text-muted-foreground">
                  این یه نمونه کار است؛ هیچ اطلاعاتی به سرور ارسال نمی‌شود.
                </p>
              </form>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}