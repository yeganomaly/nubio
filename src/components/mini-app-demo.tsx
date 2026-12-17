"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { FlatProduct, GhostBadge } from "@/components/flat-art";

type Msg = { id: number; from: "bot" | "user"; text: string };

const GREETING = "سلام! من ایجنت فروش NUBIO Shop هستم. چه کمکی می‌تونم بکنم؟";

export function MiniAppDemo() {
  const [messages, setMessages] = React.useState<Msg[]>([
    { id: 0, from: "bot", text: GREETING },
  ]);
  const [chips, setChips] = React.useState<string[]>(["قیمت هودی؟", "موجوده؟", "سفارش می‌دم"]);
  const [typing, setTyping] = React.useState(false);
  const [payVisible, setPayVisible] = React.useState(false);
  const [paying, setPaying] = React.useState(false);
  const idRef = React.useRef(1);
  const timers = React.useRef<number[]>([]);
  const scroller = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  React.useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, chips, payVisible]);

  function push(from: Msg["from"], text: string) {
    const id = idRef.current++;
    setMessages((prev) => [...prev, { id, from, text }]);
  }

  function botSay(text: string, then?: () => void, delay = 750) {
    setTyping(true);
    const t = window.setTimeout(() => {
      setTyping(false);
      push("bot", text);
      then?.();
    }, delay);
    timers.current.push(t);
  }

  function reset() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setTyping(false);
    setPaying(false);
    setPayVisible(false);
    setMessages([{ id: idRef.current++, from: "bot", text: GREETING }]);
    setChips(["قیمت هودی؟", "موجوده؟", "سفارش می‌دم"]);
  }

  function choose(label: string) {
    if (typing) return;
    setChips([]);
    push("user", label);

    if (label === "شروع دوباره") {
      reset();
      return;
    }

    if (label === "قیمت هودی؟") {
      botSay("هودی NUBIO ۴۹۰٬۰۰۰ تومانه؛ سایزهای S تا XL موجوده.", () => {
        setChips(["موجوده؟", "سفارش می‌دم"]);
      });
      return;
    }

    if (label === "موجوده؟") {
      botSay("بله! از هر سایز ۳ عدد موجوده. می‌خوای برات کنار بذارم؟", () => {
        setChips(["سفارش می‌دم"]);
      });
      return;
    }

    if (label === "سفارش می‌دم") {
      botSay("عالی! سایزت رو انتخاب کن:", () => {
        setChips(["S", "M", "L", "XL"]);
      });
      return;
    }

    if (["S", "M", "L", "XL"].includes(label)) {
      botSay(
        `سفارش «هودی NUBIO — سایز ${label}» ثبت شد. برای پرداخت ۴۹۰٬۰۰۰ تومان روی دکمه زیر بزن.`,
        () => {
          setPayVisible(true);
        }
      );
      return;
    }
  }

  function pay() {
    if (paying) return;
    setPaying(true);
    setPayVisible(false);
    const t = window.setTimeout(() => {
      setPaying(false);
      setPaying(false);
      push("bot", "پرداخت انجام شد ✓ سفارش فردا ارسال می‌شه. ممنون که از NUBIO Shop خرید کردی!");
      setChips(["شروع دوباره"]);
    }, 1100);
    timers.current.push(t);
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <div
        className="w-[250px] max-w-full rotate-2 rounded-3xl bg-white p-3.5 text-foreground shadow-[8px_8px_0_rgba(20,17,43,0.28)]"
      >
        <div className="mb-2.5 flex items-center gap-2 border-b border-border pb-2.5 text-[0.68rem] font-bold text-muted-foreground">
          <GhostBadge className="size-6 rounded-lg" />
          NUBIO Shop
          <span className="ms-auto rounded-full bg-accent px-2 py-0.5 text-[0.55rem] font-bold text-accent-foreground">
            دموی نمونه
          </span>
        </div>

        <div className="mb-2.5 flex items-center gap-2 rounded-2xl border border-border bg-surface p-1.5">
          <FlatProduct kind="hoodie" className="size-10 rounded-xl" />
          <div className="leading-5">
            <p className="text-[0.64rem] font-extrabold">هودی NUBIO</p>
            <p className="text-[0.58rem] text-muted-foreground">۴ سایز · ۴۹۰٬۰۰۰ تومان</p>
          </div>
          <span className="ms-auto me-1 size-1.5 rounded-full bg-[#2fbf71]" aria-hidden="true" />
        </div>

        <div
          ref={scroller}
          role="log"
          aria-live="polite"
          aria-label="دموی گفتگو با ایجنت فروش"
          className="no-scrollbar flex h-[228px] flex-col gap-2 overflow-y-auto pe-0.5 text-[0.7rem] font-semibold leading-6"
        >
          {messages.map((m) => (
            <p
              key={m.id}
              className={
                m.from === "user"
                  ? "max-w-[88%] self-end rounded-xl rounded-ee-sm bg-primary px-3 py-1.5 text-white"
                  : "max-w-[90%] self-start rounded-xl rounded-es-sm bg-muted px-3 py-1.5 text-foreground"
              }
            >
              {m.text}
            </p>
          ))}
          {typing && (
            <span className="flex w-12 items-center justify-center gap-1 self-start rounded-xl rounded-es-sm bg-muted px-2.5 py-2">
              <i className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:0ms]" />
              <i className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:120ms]" />
              <i className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:240ms]" />
            </span>
          )}
          {payVisible && (
            <button
              type="button"
              onClick={pay}
              disabled={paying}
              className="self-start rounded-full bg-primary px-3 py-1.5 text-[0.65rem] font-bold text-white shadow-[0_3px_0_var(--primary-deep)] transition-transform duration-150 active:scale-[0.97] disabled:opacity-60"
            >
              پرداخت آنلاین ۴۹۰٬۰۰۰ تومان
            </button>
          )}
          {paying && (
            <span className="self-start rounded-full bg-accent px-3 py-1.5 text-[0.65rem] font-bold text-accent-foreground">
              در حال پرداخت…
            </span>
          )}
        </div>

        {chips.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-border pt-2.5">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => choose(c)}
                disabled={typing}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1.5 text-[0.65rem] font-bold text-foreground transition-colors duration-150 hover:border-primary hover:bg-accent hover:text-accent-foreground active:scale-[0.97] disabled:opacity-50"
              >
                {c === "شروع دوباره" && <RotateCcw className="size-3" aria-hidden="true" />}
                {c}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}