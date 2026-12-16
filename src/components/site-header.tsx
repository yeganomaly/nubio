"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { useSite } from "@/components/site-provider";

const NAV = [
  { href: "#services", label: "خدمات" },
  { href: "#catalog", label: "دسته‌بندی‌ها" },
  { href: "#packages", label: "پکیج‌ها" },
  { href: "#how", label: "چطور کار می‌کند؟" },
];

export function SiteHeader() {
  const { profile, savedProfile, login, logout } = useSite();
  const router = useRouter();

  function handleLogin() {
    if (savedProfile) {
      const p = login();
      if (p) {
        toast(`دوباره خوش اومدی، ${p.name}!`);
        router.push("/dashboard");
      }
    } else {
      router.push("/start");
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-[1180px] items-center gap-4 px-4 sm:px-6">
        <Brand />
        <nav aria-label="منوی اصلی" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-1.5">
          {profile ? (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={() => {
                  logout();
                  toast("از اکانتت خارج شدی. می‌تونی دوباره وارد شی.");
                }}
              >
                خروج
              </Button>
              <Button asChild>
                <Link href="/dashboard">داشبورد من</Link>
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={handleLogin}
              >
                ورود
              </Button>
              <Button asChild>
                <Link href="/start">شروع رایگان</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}