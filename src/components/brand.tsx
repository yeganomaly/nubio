import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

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
          "block overflow-hidden bg-primary",
          small ? "size-9 rounded-[10px]" : "size-10 rounded-xl"
        )}
      >
        <Image
          src={`${base}/mascot.jpeg`}
          alt=""
          width={80}
          height={80}
          priority
          className="size-full object-cover object-[center_22%]"
        />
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
        <span className="text-[0.5rem] font-bold tracking-[0.16em] text-primary">
          AI AGENCY
        </span>
      </span>
    </Link>
  );
}
