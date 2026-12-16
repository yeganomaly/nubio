import Link from "next/link";
import { Ghost } from "@/components/ghost";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-16">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="relative mb-2 flex size-[240px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#14112b]">
          <div className="dot-grid pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
          <Ghost mood="lost" float seed={13} className="relative size-[180px]" />
        </div>
        <p className="mt-6 text-xs font-bold text-primary">خطای ۴۰۴</p>
        <h1 className="mt-2 text-[clamp(1.5rem,4vw,2rem)] font-black leading-[1.5] tracking-[-0.02em]">
          این صفحه پیدا نشد
        </h1>
        <p className="mt-2 text-sm leading-8 text-muted-foreground">
          ایجنت هم گشت و پیدایش نکرد. برگرد به خانه، بقیه‌اش رو درست می‌کنیم.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/">برگرد به خانه</Link>
        </Button>
      </div>
    </main>
  );
}
