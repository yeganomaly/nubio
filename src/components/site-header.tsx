"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { toast } from "sonner";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { useSite } from "@/components/site-provider";

const NAV = [
  { href: "#services", label: "خدمات" },
  { href: "#catalog", label: "دسته‌بندی‌ها" },
  { href: "#packages", label: "پکیج‌ها" },
  { href: "#how", label: "چطور کار می‌کند؟" },
  { href: "#faq", label: "سؤال‌ها" },
];

export function SiteHeader() {
  const { profile, savedProfile, login, logout } = useSite();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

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

  function handleLogout() {
    logout();
    toast("از اکانتت خارج شدی. می‌تونی دوباره وارد شی.");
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
                onClick={handleLogout}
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
          <Button
            variant="ghost"
            size="icon-sm"
            className="md:hidden"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-white md:hidden"
        >
          <nav
            aria-label="منوی موبایل"
            className="mx-auto flex w-full max-w-[1180px] flex-col gap-0.5 px-4 py-3 sm:px-6"
          >
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-1.5 flex flex-col gap-0.5 border-t border-border pt-1.5">
              {profile ? (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    handleLogout();
                  }}
                  className="rounded-xl px-3 py-2.5 text-start text-sm font-semibold text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                >
                  خروج
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    handleLogin();
                  }}
                  className="rounded-xl px-3 py-2.5 text-start text-sm font-semibold text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                >
                  ورود
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}