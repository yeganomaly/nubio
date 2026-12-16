"use client";

import * as React from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ServiceDemo } from "@/components/service-demo-kit";
import { useSite } from "@/components/site-provider";
import { demoFor } from "@/lib/service-demos";

export type DemoSubject = { title: string; desc: string; category: string };

export function ServiceDemoDialog({
  subject,
  onClose,
}: {
  subject: DemoSubject | null;
  onClose: () => void;
}) {
  const { openRequest } = useSite();
  const spec = subject ? demoFor(subject.title) : null;

  function requestDemo() {
    if (!subject) return;
    const title = subject.title;
    onClose();
    window.setTimeout(() => openRequest(title), 140);
  }

  return (
    <Dialog
      open={!!subject}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[92dvh] gap-4 overflow-y-auto p-5 sm:max-w-2xl sm:p-6">
        {subject && spec ? (
          <>
            <div className="pe-9">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[0.64rem] font-bold text-accent-foreground">
                <i className="size-1.5 animate-pulse rounded-full bg-pink" /> دموی نمونه · {subject.category}
              </span>
              <DialogTitle className="mt-2 text-lg sm:text-xl">{subject.title}</DialogTitle>
              <DialogDescription className="mt-1 leading-7">{subject.desc}</DialogDescription>
            </div>

            <div className="rounded-3xl border border-border bg-surface p-3 sm:p-4">
              <ServiceDemo key={subject.title} spec={spec} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-border pt-4">
              <p className="max-w-[15rem] text-[0.7rem] leading-6 text-muted-foreground">
                این یه نمونهٔ کوچیکه؛ نسخهٔ واقعی با داده‌ها و برند خودت ساخته می‌شه.
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full px-3 py-2 text-[0.72rem] font-bold text-muted-foreground transition-colors hover:text-foreground"
                >
                  بستن
                </button>
                <Button type="button" onClick={requestDemo} className="gap-1.5">
                  همین رو برای من بساز <ArrowLeft className="size-4" />
                </Button>
              </div>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
