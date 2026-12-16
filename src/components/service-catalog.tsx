"use client";

import * as React from "react";
import { cn } from "cn";
import { RequestButton } from "@/components/request-button";
import { ServiceIcon } from "@/components/service-icon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CATEGORIES, faNum } from "@/lib/nubio";

export function ServiceCatalog({ className }: { className?: string }) {
  const total = React.useMemo(
    () => CATEGORIES.reduce((sum, c) => sum + c.services.length, 0),
    []
  );

  return (
    <Tabs dir="rtl" defaultValue={CATEGORIES[0].id} className={cn("w-full", className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-muted-foreground">
          {faNum(CATEGORIES.length)} دسته · {faNum(total)} سرویس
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

      {CATEGORIES.map((c) => (
        <TabsContent
          key={c.id}
          value={c.id}
          className="step-swap mt-4 rounded-3xl border border-border bg-white p-5 sm:p-8"
        >
          <p className="mb-6 max-w-2xl text-sm leading-8 text-muted-foreground">{c.desc}</p>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {c.services.map((s) => (
              <div key={s.title} className="flex gap-3">
                <span
                  className="mt-[0.95rem] size-1.5 shrink-0 rounded-full bg-pink"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-[0.92rem] font-extrabold leading-8">{s.title}</h3>
                  <p className="mt-0.5 text-[0.8rem] leading-8 text-muted-foreground">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-border pt-6">
            <p className="text-[0.82rem] text-muted-foreground">
              این دسته رو تکی می‌خوای یا داخل پکیج؟
            </p>
            <RequestButton subject={c.title} size="sm">
              درخواست مشاوره
            </RequestButton>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
