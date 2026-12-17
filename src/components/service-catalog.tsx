"use client";

import * as React from "react";
import { ChevronDown, MousePointerClick, Play } from "lucide-react";
import { cn } from "cn";
import { RequestButton } from "@/components/request-button";
import {
  ServiceDemoDialog,
  type DemoSubject,
} from "@/components/service-demo-dialog";
import { ServiceIcon } from "@/components/service-icon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CATEGORIES, faNum } from "@/lib/nubio";

const PREVIEW_COUNT = 4;

export function ServiceCatalog({ className }: { className?: string }) {
  const [active, setActive] = React.useState<DemoSubject | null>(null);
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});
  const total = React.useMemo(
    () => CATEGORIES.reduce((sum, c) => sum + c.services.length, 0),
    []
  );

  return (
    <>
      <Tabs dir="rtl" defaultValue={CATEGORIES[0].id} className={cn("w-full", className)}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <span className="text-xs font-semibold text-muted-foreground">
            {faNum(CATEGORIES.length)} دسته · {faNum(total)} سرویس
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
            <MousePointerClick className="size-3.5" />
            روی هر سرویس بزن تا دموی کوچیکش باز بشه
          </span>
        </div>

        <TabsList
          style={{ height: "auto" }}
          className="no-scrollbar flex w-full flex-wrap items-center gap-1.5 rounded-none bg-transparent p-0"
        >
          {CATEGORIES.map((c) => (
            <TabsTrigger
              key={c.id}
              value={c.id}
              className="h-11 flex-none gap-2 rounded-full border border-border bg-white px-4 text-[0.82rem] font-bold text-muted-foreground transition-colors duration-150 hover:border-primary hover:text-primary data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-[0_3px_0_var(--primary-deep)]"
            >
              <ServiceIcon name={c.icon} className="size-4" />
              {c.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {CATEGORIES.map((c) => {
          const showAll = !!expanded[c.id];
          const list = showAll ? c.services : c.services.slice(0, PREVIEW_COUNT);
          const hasMore = c.services.length > PREVIEW_COUNT;
          return (
            <TabsContent
              key={c.id}
              value={c.id}
              className="step-swap mt-4 rounded-3xl border border-border bg-white p-4 sm:p-7"
            >
              <p className="mb-5 max-w-2xl text-sm leading-8 text-muted-foreground">{c.desc}</p>
              <div className="grid gap-x-3 gap-y-1.5 sm:grid-cols-2">
                {list.map((s) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setActive({ title: s.title, desc: s.desc, category: c.title })}
                    className="group flex w-full items-start gap-3 rounded-2xl p-2.5 text-start transition-colors duration-150 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span
                      className="mt-[0.9rem] size-1.5 shrink-0 rounded-full bg-pink"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.92rem] font-extrabold leading-8">{s.title}</span>
                      <span className="mt-0.5 block text-[0.8rem] leading-8 text-muted-foreground">
                        {s.desc}
                      </span>
                    </span>
                    <span className="mt-2 inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-white px-2 py-1 text-[0.6rem] font-bold text-primary transition-colors duration-150 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                      <Play className="size-2.5 fill-current" /> دمو
                    </span>
                  </button>
                ))}
              </div>

              {hasMore && (
                <button
                  type="button"
                  onClick={() => setExpanded((x) => ({ ...x, [c.id]: !showAll }))}
                  aria-expanded={showAll}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-[0.72rem] font-bold text-primary transition-colors duration-150 hover:border-primary hover:bg-accent"
                >
                  {showAll ? "نمایش کمتر" : `مشاهده همهٔ ${faNum(c.services.length)} سرویس این دسته`}
                  <ChevronDown
                    className={`size-3.5 transition-transform duration-200 ${showAll ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-border pt-5">
                <p className="text-[0.82rem] text-muted-foreground">
                  این دسته رو تکی می‌خوای یا داخل پکیج؟
                </p>
                <RequestButton subject={c.title} size="sm">
                  درخواست مشاوره
                </RequestButton>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>

      <ServiceDemoDialog subject={active} onClose={() => setActive(null)} />
    </>
  );
}
