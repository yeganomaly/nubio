import Link from "next/link";
import { cn } from "cn";
import { Ghost } from "@/components/ghost";

export function Brand({
  href = "/",
  small = false,
  className,
}: {
  href?: string;
  small?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="NUBIO - صفحه اصلی"
      className={cn("inline-flex shrink-0 items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "flex shrink-0 items-center justify-center overflow-hidden bg-[#14112b] p-[3px]",
          small ? "size-9 rounded-[9px]" : "size-10 rounded-[11px]"
        )}
      >
        <Ghost className="size-full" />
      </span>
      <span className="flex flex-col gap-1 leading-none">
        <span
          className={cn(
            "font-black tracking-wide",
            small ? "text-[1.05rem]" : "text-[1.3rem]"
          )}
        >
          NUBIO
        </span>
        <span className="text-[0.5rem] font-bold tracking-[0.22em] text-muted-foreground">
          AI AGENCY
        </span>
      </span>
    </Link>
  );
}
