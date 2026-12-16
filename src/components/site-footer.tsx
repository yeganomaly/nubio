import { Brand } from "@/components/brand";

const LINKS = [
  { href: "#services", label: "خدمات" },
  { href: "#catalog", label: "دسته‌بندی‌ها" },
  { href: "#packages", label: "پکیج‌ها" },
  { href: "#how", label: "چطور کار می‌کند؟" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto grid w-full max-w-[1180px] gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_auto] md:items-start">
        <div>
          <Brand />
          <p className="mt-4 max-w-xs text-sm leading-8 text-muted-foreground">
            آژانس هوش مصنوعی برای آدم‌هایی که وقتشان ارزشمند است.
          </p>
        </div>
        <nav aria-label="لینک‌های فوتر" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-muted-foreground md:pt-2">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors duration-150 hover:text-primary">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="border-t border-border pt-6 text-xs text-muted-foreground md:col-span-2">
          © ۲۰۲۶ NUBIO · نسخه نمایشی ایده
        </p>
      </div>
    </footer>
  );
}