"use client";

import * as React from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { RequestButton } from "@/components/request-button";
import { ServiceDemoDialog, type DemoSubject } from "@/components/service-demo-dialog";
import { ServiceIcon } from "@/components/service-icon";
import {
  CATEGORIES,
  faNum,
  QUESTIONS,
  recommend,
  type Profile,
  type Role,
} from "@/lib/nubio";

/** which catalog service title maps to which interactive demo */
const DEMO_FOR_SERVICE: Record<string, string> = {
  telegram: "مینی‌اپ فروش تلگرامی",
  automation: "گردش‌کار n8n و Make",
  content: "تولید محتوا با لحن برند",
  social: "سوشال منیجر",
  deals: "مدیر درخواست‌های تبلیغاتی",
  legal: "کتابخانه شخصی و ایجنت حقوقی",
  custom: "گزارش‌های خودکار",
};

function resolveDemo(title: string): DemoSubject | null {
  for (const c of CATEGORIES) {
    const s = c.services.find((x) => x.title === title);
    if (s) return { title: s.title, desc: s.desc, category: c.title };
  }
  return null;
}

const ROLES: { id: Role; label: string; hint: string }[] = [
  { id: "creator", label: "کریتور / اینفلوئنسر", hint: "پیج، محتوا و همکاری با برندها" },
  { id: "business", label: "صاحب کسب‌وکار", hint: "فروش، پشتیبانی و اتوماسیون" },
];

export function SmartMatch() {
  const [role, setRole] = React.useState<Role | null>(null);
  const [answer, setAnswer] = React.useState<string | null>(null);
  const [active, setActive] = React.useState<DemoSubject | null>(null);

  const question = role ? QUESTIONS[role][1] : null;

  const picks = React.useMemo(() => {
    if (!role || !answer || !question) return [];
    const profile: Profile = {
      name: "",
      email: "",
      role,
      answers: { [question.id]: answer },
      createdAt: "",
    };
    return recommend(profile);
  }, [role, answer, question]);

  function pickRole(next: Role) {
    if (next !== role) setAnswer(null);
    setRole(next);
  }

  function reset() {
    setRole(null);
    setAnswer(null);
  }

  return (
    <div className="rounded-3xl border border-border bg-white p-5 shadow-[8px_8px_0_var(--accent)] sm:p-7">
      {!role ? (
        <div>
          <p className="text-[0.8rem] font-extrabold text-primary">قدم اول</p>
          <p className="mt-1 text-lg font-extrabold leading-8">تو کدوم سمت وایستادی؟</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => pickRole(r.id)}
                className="rounded-2xl border border-border bg-white p-4 text-start transition-colors duration-150 hover:border-primary hover:bg-accent/50"
              >
                <span className="block text-[0.95rem] font-extrabold leading-7">{r.label}</span>
                <span className="mt-0.5 block text-[0.78rem] text-muted-foreground">{r.hint}</span>
              </button>
            ))}
          </div>
        </div>
      ) : !answer ? (
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[0.8rem] font-extrabold text-primary">قدم دوم</p>
            <button
              type="button"
              onClick={reset}
              className="text-xs font-bold text-muted-foreground hover:text-foreground"
            >
              تغییر نقش
            </button>
          </div>
          <p className="mt-1 text-lg font-extrabold leading-8">{question?.title}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {question?.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setAnswer(opt)}
                className="min-h-11 rounded-full border border-border bg-white px-4 text-[0.82rem] font-semibold transition-colors duration-150 hover:border-primary hover:bg-accent/60 hover:text-primary"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-[0.8rem] font-extrabold text-primary">
              <Sparkles className="size-3.5" /> راهکار پیشنهادی برای «{answer}»
            </p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="size-3" /> شروع دوباره
            </button>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {picks.map((s, i) => (
              <article key={s.id} className="flex flex-col rounded-2xl border border-border bg-surface p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="grid size-10 place-items-center rounded-xl bg-white text-primary">
                    <ServiceIcon name={s.icon} className="size-5" />
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[0.6rem] font-bold text-muted-foreground">
                    پیشنهاد {faNum(i + 1)}
                  </span>
                </div>
                <h3 className="mt-3 text-[0.95rem] font-extrabold leading-7">{s.title}</h3>
                <p className="mt-1 flex-1 text-[0.78rem] leading-7 text-muted-foreground">{s.desc}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActive(resolveDemo(DEMO_FOR_SERVICE[s.id] ?? ""))}
                    className="rounded-full border border-border bg-white px-3 py-1.5 text-[0.68rem] font-bold text-primary transition-colors duration-150 hover:border-primary"
                  >
                    دیدن دمو
                  </button>
                  <RequestButton subject={s.title} size="sm">
                    درخواست این راهکار
                  </RequestButton>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-[0.72rem] leading-6 text-muted-foreground">
            این ترکیب بر اساس جواب‌هات پیشنهاد شده؛ توی داشبورد بر اساس بقیهٔ جزئیات دقیق‌ترش می‌کنیم.
          </p>
        </div>
      )}

      <ServiceDemoDialog subject={active} onClose={() => setActive(null)} />
    </div>
  );
}
