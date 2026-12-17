"use client";

import * as React from "react";
import { ArrowLeft } from "lucide-react";
import { FlatDocArt, FlatPerson, FlatProduct } from "@/components/flat-art";
import { RequestButton } from "@/components/request-button";
import { ServiceDemoDialog, type DemoSubject } from "@/components/service-demo-dialog";
import { CATEGORIES } from "@/lib/nubio";

type DemoCase = {
  tag: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  demoTitle: string;
  requestSubject: string;
  art: React.ReactNode;
};

const CASES: DemoCase[] = [
  {
    tag: "فروشگاه اینستاگرامی",
    title: "فروش خودکار برای یه پیج پوشاک",
    challenge: "دایرکتها پر از سؤال قیمت و سایز، و ثبت سفارش دستی روی دفتر.",
    solution:
      "ایجنت پاسخگوی دایرکت، مینی‌اپ فروش تلگرامی و پیگیری خودکار سفارش؛ همه به یه کاتالوگ وصل.",
    outcome: "مشتری از پیج تا پرداخت مسیر رو خودش طی می‌کنه؛ تیم فقط سفارشها رو تأیید می‌کنه.",
    demoTitle: "مینی‌اپ فروش تلگرامی",
    requestSubject: "راهکار فروش خودکار فروشگاه اینستاگرامی",
    art: <FlatProduct kind="hoodie" className="size-20" />,
  },
  {
    tag: "وکیل دادگستری",
    title: "کتابخانهٔ شخصی + ایجنت حقوقی",
    challenge: "گشتن بین قوانین، تبصره‌ها و رأی‌ها برای پیدا کردن یه مادهٔ مرتبط، وقتگیره.",
    solution:
      "آرشیو شخصی اسناد و قوانین + ایجنتی که با زبان طبیعی جست‌وجو می‌کنه و منبع هر جواب رو می‌ده.",
    outcome: "جواب هر سؤال با ذکر ماده و سند می‌آد؛ پرونده‌ها هم منظم و قابل جست‌وجو می‌مونن.",
    demoTitle: "کتابخانه شخصی و ایجنت حقوقی",
    requestSubject: "راهکار کتابخانه و ایجنت حقوقی",
    art: <FlatDocArt className="h-20 w-auto" />,
  },
  {
    tag: "کریتور / اینفلوئنسر",
    title: "مدیریت درخواست‌های تبلیغاتی",
    challenge: "همکاری‌ها بین دایرکت، ایمیل و پیام برندها گم می‌شن و نرخ‌نامه هم دستی فرستاده می‌شه.",
    solution:
      "اینباکس واحد برای درخواست‌ها، غربال و پیگیری خودکار + ارسال مدیاکیت و نرخ‌نامه.",
    outcome: "هر درخواست یه وضعیت مشخص داره؛ برندها جواب سریع می‌گیرن و همکاریها روی زمین نمی‌مونن.",
    demoTitle: "مدیر درخواست‌های تبلیغاتی",
    requestSubject: "راهکار مدیریت درخواست‌های تبلیغاتی",
    art: <FlatPerson name="creator" className="size-20" />,
  },
];

function resolveDemo(title: string): DemoSubject | null {
  for (const c of CATEGORIES) {
    const s = c.services.find((x) => x.title === title);
    if (s) return { title: s.title, desc: s.desc, category: c.title };
  }
  return null;
}

export function DemoProjects() {
  const [active, setActive] = React.useState<DemoSubject | null>(null);

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-3">
        {CASES.map((c) => (
          <article
            key={c.title}
            className="lift flex flex-col rounded-3xl border border-border bg-white p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-accent px-3 py-1 text-[0.66rem] font-bold text-accent-foreground">
                {c.tag}
              </span>
              <span className="rounded-full border border-dashed border-input px-2.5 py-1 text-[0.6rem] font-bold text-muted-foreground">
                پروژهٔ نمایشی
              </span>
            </div>

            <div className="mt-5 flex items-center justify-center rounded-2xl bg-surface p-5">
              {c.art}
            </div>

            <h3 className="mt-5 text-[1.02rem] font-extrabold leading-8">{c.title}</h3>

            <dl className="mt-3 flex flex-1 flex-col gap-2.5 text-[0.8rem] leading-7">
              <div>
                <dt className="font-bold text-foreground">چالش</dt>
                <dd className="text-muted-foreground">{c.challenge}</dd>
              </div>
              <div>
                <dt className="font-bold text-foreground">راهکار</dt>
                <dd className="text-muted-foreground">{c.solution}</dd>
              </div>
              <div>
                <dt className="font-bold text-foreground">نتیجه</dt>
                <dd className="text-muted-foreground">{c.outcome}</dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActive(resolveDemo(c.demoTitle))}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-[0.7rem] font-bold text-primary transition-colors duration-150 hover:border-primary"
              >
                دیدن دمو <ArrowLeft className="size-3.5" aria-hidden="true" />
              </button>
              <RequestButton subject={c.requestSubject} size="sm">
                درخواست همین راهکار
              </RequestButton>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-5 text-xs leading-6 text-muted-foreground">
        این‌ها پروژه‌های نمایشی NUBIO هستن، نه کار واقعی مشتری‌ها — ساخته شدن تا ببینی هر راهکار
        چطور کار می‌کنه.
      </p>

      <ServiceDemoDialog subject={active} onClose={() => setActive(null)} />
    </>
  );
}
