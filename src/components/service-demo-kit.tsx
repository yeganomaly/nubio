"use client";

import * as React from "react";
import {
  Activity,
  BellRing,
  Bookmark,
  Bot,
  CalendarDays,
  ChartColumn,
  Check,
  ChevronDown,
  ClipboardList,
  Clock,
  Copy,
  Database,
  FileText,
  Globe,
  Inbox,
  Layers,
  Link2,
  ListChecks,
  Mail,
  Mic,
  Package,
  Play,
  ReceiptText,
  RotateCcw,
  Search,
  Send,
  ShoppingCart,
  Sparkles,
  Table2,
  UserPlus,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import {
  FlatDocArt,
  FlatLogo,
  FlatPageArt,
  FlatPerson,
  FlatProduct,
  GhostBadge,
  PlatformMark,
} from "@/components/flat-art";
import { MiniAppDemo } from "@/components/mini-app-demo";
import { faNum } from "@/lib/nubio";
import type { DemoSpec } from "@/lib/service-demos";

type ChatSpec = Extract<DemoSpec, { kind: "chat" }>;
type VoiceSpec = Extract<DemoSpec, { kind: "voice" }>;
type WorkflowSpec = Extract<DemoSpec, { kind: "workflow" }>;
type DocsSpec = Extract<DemoSpec, { kind: "docs" }>;
type GenSpec = Extract<DemoSpec, { kind: "generate" }>;
type CalSpec = Extract<DemoSpec, { kind: "calendar" }>;
type MetricsSpec = Extract<DemoSpec, { kind: "stats"; variant: "metrics" }>;
type TableSpec = Extract<DemoSpec, { kind: "stats"; variant: "table" }>;
type FeedSpec = Extract<DemoSpec, { kind: "stats"; variant: "feed" }>;
type StatusSpec = Extract<DemoSpec, { kind: "stats"; variant: "status" }>;
type TilesSpec = Extract<DemoSpec, { kind: "showcase"; variant: "tiles" }>;
type StorySpec = Extract<DemoSpec, { kind: "showcase"; variant: "storyboard" }>;
type BrowserSpec = Extract<DemoSpec, { kind: "showcase"; variant: "browser" }>;
type MembershipSpec = Extract<DemoSpec, { kind: "showcase"; variant: "membership" }>;
type MediakitSpec = Extract<DemoSpec, { kind: "showcase"; variant: "mediakit" }>;
type CheckoutSpec = Extract<DemoSpec, { kind: "showcase"; variant: "checkout" }>;
type GeoSpec = Extract<DemoSpec, { kind: "geo" }>;
type PipeSpec = Extract<DemoSpec, { kind: "pipeline" }>;
type InboxSpec = Extract<DemoSpec, { kind: "inbox" }>;

const BTN =
  "inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-[0.7rem] font-bold text-white shadow-[0_3px_0_var(--primary-deep)] transition-transform duration-150 hover:bg-primary-hover active:translate-y-0.5 active:shadow-none disabled:opacity-60";

const CHIP =
  "rounded-full border border-border bg-white px-2.5 py-1.5 text-[0.68rem] font-bold transition-colors duration-150 hover:border-primary hover:bg-accent hover:text-accent-foreground active:scale-[0.97] disabled:opacity-50";

function useLater() {
  const timers = React.useRef<number[]>([]);
  React.useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);
  return React.useCallback((ms: number, fn: () => void) => {
    const t = window.setTimeout(fn, ms);
    timers.current.push(t);
  }, []);
}

/* ----------------------------- flat icon tiles ---------------------------- */

const TILE_TONES = [
  { bg: "bg-accent", fg: "text-primary" },
  { bg: "bg-[#fde8f0]", fg: "text-[#c2477c]" },
  { bg: "bg-[#e8f3fd]", fg: "text-[#1f6fb0]" },
  { bg: "bg-[#fdf3d8]", fg: "text-[#8a6a12]" },
  { bg: "bg-[#e6f6ec]", fg: "text-[#1c7a43]" },
] as const;

function nodeTile(label: string, i: number) {
  let node: React.ReactNode = <Workflow className="size-4" />;
  if (label.includes("ایمیل") || label.includes("Gmail")) node = <Mail className="size-4" />;
  else if (label.includes("فرم")) node = <ClipboardList className="size-4" />;
  else if (label.includes("ورق") || label.includes("CRM")) node = <Table2 className="size-4" />;
  else if (label.includes("تلگرام") || label.includes("پیام") || label.includes("یادآوری"))
    node = <Send className="size-4" />;
  else if (label.includes("اعلان") || label.includes("هشدار")) node = <BellRing className="size-4" />;
  else if (
    label.includes("فاکتور") ||
    label.includes("حساب") ||
    label.includes("مالی") ||
    label.includes("هزینه") ||
    label.includes("پرداخت")
  )
    node = <ReceiptText className="size-4" />;
  else if (label.includes("جلسه") || label.includes("صوت")) node = <Mic className="size-4" />;
  else if (label.includes("تسک") || label.includes("پروژه")) node = <ListChecks className="size-4" />;
  else if (label.includes("رزومه") || label.includes("مصاحبه") || label.includes("منابع"))
    node = <Users className="size-4" />;
  else if (label.includes("موجودی") || label.includes("انبار")) node = <Package className="size-4" />;
  else if (label.includes("لید") || label.includes("مشتری")) node = <UserPlus className="size-4" />;
  else if (label.includes("گزارش") || label.includes("فروش")) node = <ChartColumn className="size-4" />;
  else if (label.includes("ثبت") || label.includes("API") || label.includes("سیستم"))
    node = <Database className="size-4" />;
  else if (label.includes("تقویم") || label.includes("نوبت")) node = <CalendarDays className="size-4" />;
  else if (label.includes("سفارش") || label.includes("سبد") || label.includes("تخفیف"))
    node = <ShoppingCart className="size-4" />;
  else if (label.includes("تشخیص")) node = <Sparkles className="size-4" />;
  else if (label.includes("پایش") || label.includes("خواندن")) node = <Activity className="size-4" />;
  const tone = TILE_TONES[i % TILE_TONES.length];
  return { bg: tone.bg, fg: tone.fg, node };
}

function metricTile(label: string, i: number) {
  let node: React.ReactNode = <Activity className="size-3.5" />;
  if (label.includes("فالوور") || label.includes("پیج")) node = <Users className="size-3.5" />;
  else if (label.includes("تعامل")) node = <Activity className="size-3.5" />;
  else if (label.includes("ساعت")) node = <Clock className="size-3.5" />;
  else if (label.includes("سرویس")) node = <Layers className="size-3.5" />;
  else if (label.includes("درخواست")) node = <Inbox className="size-3.5" />;
  else if (label.includes("ذخیره")) node = <Bookmark className="size-3.5" />;
  const tone = TILE_TONES[(i + 1) % TILE_TONES.length];
  return { bg: tone.bg, fg: tone.fg, node };
}

function statusTile(name: string) {
  let node: React.ReactNode = <Activity className="size-4" />;
  if (name.includes("سایت")) node = <Globe className="size-4" />;
  else if (name.includes("ایجنت")) node = <Bot className="size-4" />;
  else if (name.includes("مینی") || name.includes("تلگرام")) node = <Send className="size-4" />;
  return node;
}

/* ---------------------------------- chat ---------------------------------- */

type ChatMsg = { id: number; from: "them" | "agent"; text: string; tag?: string };

function ChatDemo({ spec }: { spec: ChatSpec }) {
  const [msgs, setMsgs] = React.useState<ChatMsg[]>([{ id: 0, from: "agent", text: spec.greeting }]);
  const [typing, setTyping] = React.useState(false);
  const [used, setUsed] = React.useState<string[]>([]);
  const idRef = React.useRef(1);
  const later = useLater();
  const scroller = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing]);

  function send(q: string) {
    if (typing || used.includes(q)) return;
    const hit = spec.reply.find((r) => r.q === q);
    setMsgs((m) => [...m, { id: idRef.current++, from: "them", text: q }]);
    setUsed((u) => [...u, q]);
    setTyping(true);
    later(650, () => {
      setTyping(false);
      setMsgs((m) => [
        ...m,
        { id: idRef.current++, from: "agent", text: hit?.a ?? "…", tag: hit?.tag },
      ]);
    });
  }

  function reset() {
    setMsgs([{ id: idRef.current++, from: "agent", text: spec.greeting }]);
    setUsed([]);
    setTyping(false);
  }

  const rest = spec.chips.filter((c) => !used.includes(c));

  return (
    <div className="mx-auto flex w-full max-w-md flex-col">
      <div className="flex items-center gap-2.5 rounded-t-2xl border border-border bg-white px-3.5 py-2.5">
        <GhostBadge className="size-9 rounded-xl" />
        <div className="min-w-0">
          <p className="truncate text-xs font-extrabold leading-5">{spec.agent}</p>
          <p className="truncate text-[0.68rem] text-muted-foreground">{spec.role}</p>
        </div>
        <span className="ms-auto inline-flex shrink-0 items-center gap-1.5 text-[0.64rem] font-bold text-muted-foreground">
          <i className="size-1.5 rounded-full bg-[#2fbf71]" /> آنلاین
        </span>
      </div>

      <div
        ref={scroller}
        aria-live="polite"
        className="no-scrollbar flex h-[250px] flex-col gap-2 overflow-y-auto border-x border-border bg-surface p-3.5"
      >
        {msgs.map((m) => (
          <div
            key={m.id}
            className={
              m.from === "agent"
                ? "flex max-w-[92%] items-end gap-1.5 self-start"
                : "flex max-w-[86%] flex-col items-end gap-1 self-end"
            }
          >
            {m.from === "agent" && <GhostBadge className="size-6 rounded-lg" />}
            <div className={m.from === "agent" ? "flex flex-col items-start gap-1" : "flex flex-col items-end gap-1"}>
              <span
                className={
                  m.from === "agent"
                    ? "rounded-2xl rounded-ss-md border border-border bg-white px-3 py-2 text-[0.76rem] font-semibold leading-6"
                    : "rounded-2xl rounded-se-md bg-primary px-3 py-2 text-[0.76rem] font-semibold leading-6 text-white"
                }
              >
                {m.text}
              </span>
              {m.tag && (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[0.6rem] font-bold text-accent-foreground">
                  <Check className="size-2.5" /> {m.tag}
                </span>
              )}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex items-end gap-1.5 self-start">
            <GhostBadge className="size-6 rounded-lg" />
            <span className="flex w-12 items-center justify-center gap-1 rounded-xl rounded-es-sm border border-border bg-white px-2.5 py-2">
              <i className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:0ms]" />
              <i className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:120ms]" />
              <i className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:240ms]" />
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 rounded-b-2xl border border-border bg-white px-3.5 py-2.5">
        {rest.map((c) => (
          <button key={c} type="button" onClick={() => send(c)} disabled={typing} className={CHIP}>
            {c}
          </button>
        ))}
        {rest.length === 0 && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1.5 text-[0.68rem] font-bold text-accent-foreground"
          >
            <RotateCcw className="size-3" /> شروع دوباره
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------- voice --------------------------------- */

function VoiceDemo({ spec }: { spec: VoiceSpec }) {
  const [step, setStep] = React.useState(0);
  const [phase, setPhase] = React.useState<"ringing" | "live" | "done">("ringing");
  const [sec, setSec] = React.useState(0);
  const later = useLater();
  const lines = spec.lines;

  const start = React.useCallback(() => {
    setStep(0);
    setSec(0);
    setPhase("ringing");
    later(650, () => setPhase("live"));
    lines.forEach((_, i) => later(1200 + i * 900, () => setStep(i + 1)));
    later(1200 + lines.length * 900 + 400, () => setPhase("done"));
  }, [later, lines]);

  React.useEffect(() => {
    const t = window.setTimeout(start, 60);
    return () => window.clearTimeout(t);
  }, [start]);

  React.useEffect(() => {
    if (phase !== "live") return;
    const t = window.setInterval(() => setSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [phase]);

  const clock = `${faNum(Math.floor(sec / 60)).padStart(2, "۰")}:${faNum(sec % 60).padStart(2, "۰")}`;
  const status =
    phase === "ringing" ? "در حال اتصال…" : phase === "live" ? `${clock} · در حال مکالمه` : "پایان تماس";

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-white p-3.5">
        <span className="relative shrink-0">
          <FlatPerson name={spec.who} className="size-11" />
          {phase === "ringing" && (
            <i className="absolute inset-0 animate-ping rounded-full border border-primary/40" />
          )}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold leading-6">{spec.who}</p>
          <p className="truncate text-[0.7rem] text-muted-foreground">{spec.org}</p>
        </div>
        <div className="ms-auto flex shrink-0 items-end gap-[3px]" aria-hidden="true">
          {[8, 16, 22, 12, 18, 9, 14].map((h, i) => (
            <i
              key={i}
              className={
                phase === "live"
                  ? "w-1 animate-pulse rounded-full bg-primary"
                  : "w-1 rounded-full bg-border"
              }
              style={{ height: h, animationDelay: `${i * 120}ms` }}
            />
          ))}
        </div>
      </div>
      <p className="mt-2 px-1 text-[0.68rem] font-bold text-muted-foreground">{status}</p>

      <div
        aria-live="polite"
        className="no-scrollbar mt-2 flex h-[190px] flex-col gap-2 overflow-y-auto rounded-2xl border border-border bg-surface p-3"
      >
        {lines.slice(0, step).map((l, i) => (
          <div
            key={i}
            className={`flex max-w-[92%] items-end gap-1.5 ${
              l.who === "agent" ? "self-start" : "self-end"
            }`}
          >
            {l.who === "agent" ? (
              <GhostBadge className="size-6 rounded-lg" />
            ) : (
              <FlatPerson name={spec.who} className="size-6" />
            )}
            <span
              className={
                l.who === "agent"
                  ? "rounded-2xl rounded-ss-md border border-border bg-white px-3 py-2 text-[0.74rem] font-semibold leading-6"
                  : "rounded-2xl rounded-se-md bg-primary px-3 py-2 text-[0.74rem] font-semibold leading-6 text-white"
              }
            >
              {l.text}
            </span>
          </div>
        ))}
        {step === 0 && <p className="m-auto text-[0.68rem] text-muted-foreground">تماس در حال برقرار شدن…</p>}
      </div>

      {phase === "done" ? (
        <div className="mt-3 rounded-2xl border border-border bg-white p-3.5">
          <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-extrabold">
            <Check className="size-3.5 text-[#2fbf71]" /> {spec.result.title}
          </p>
          <dl className="grid gap-1.5">
            {spec.result.rows.map(([k, v]) => (
              <div
                key={k}
                className="flex items-baseline justify-between gap-3 border-b border-dashed border-border pb-1.5 last:border-0 last:pb-0"
              >
                <dt className="text-[0.66rem] text-muted-foreground">{k}</dt>
                <dd className="text-[0.7rem] font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={start} className={`${CHIP} mt-3 inline-flex items-center gap-1`}>
            <RotateCcw className="size-3" /> پخش دوباره
          </button>
        </div>
      ) : (
        <p className="mt-2 text-center text-[0.66rem] text-muted-foreground">
          این یه تماس نمونه‌ست؛ تو نسخهٔ واقعی با صدای درست و داده‌های خودت تماس می‌گیره.
        </p>
      )}
    </div>
  );
}

/* -------------------------------- workflow -------------------------------- */

function WorkflowDemo({ spec }: { spec: WorkflowSpec }) {
  const [step, setStep] = React.useState(-1);
  const [logs, setLogs] = React.useState<string[]>([]);
  const [done, setDone] = React.useState(false);
  const [running, setRunning] = React.useState(false);
  const later = useLater();
  const nodes = spec.nodes;
  const logSpec = spec.logs;

  const start = React.useCallback(() => {
    setStep(-1);
    setLogs([]);
    setDone(false);
    setRunning(true);
    nodes.forEach((_, i) => later(420 + i * 650, () => setStep(i)));
    logSpec.forEach((l, i) => later(520 + i * 600, () => setLogs((x) => [...x, l])));
    later(520 + logSpec.length * 600 + 500, () => {
      setRunning(false);
      setDone(true);
    });
  }, [later, nodes, logSpec]);

  React.useEffect(() => {
    const t = window.setTimeout(start, 60);
    return () => window.clearTimeout(t);
  }, [start]);

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-extrabold leading-6">{spec.title}</p>
          <p className="mt-0.5 inline-flex items-center gap-1.5 text-[0.68rem] text-muted-foreground">
            <Zap className="size-3 shrink-0 text-pink" /> تریگر: {spec.trigger}
          </p>
        </div>
        <button type="button" onClick={start} disabled={running} className={BTN}>
          <Play className="size-3 fill-current" /> {running ? "در حال اجرا…" : "اجرا کن"}
        </button>
      </div>

      <ol className="grid gap-2 sm:grid-cols-2">
        {nodes.map((n, i) => {
          const isDone = i <= step;
          const tile = nodeTile(n.label, i);
          return (
            <li
              key={n.label}
              className={`flex items-center gap-2.5 rounded-2xl border p-2.5 transition-colors duration-200 ${
                isDone ? "border-primary bg-white" : "border-border bg-white/60"
              }`}
            >
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[0.62rem] font-black transition-colors duration-200 ${
                  isDone ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                }`}
              >
                {isDone ? <Check className="size-3" /> : faNum(i + 1)}
              </span>
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-xl ${tile.bg} ${tile.fg}`}
              >
                {tile.node}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[0.75rem] font-extrabold leading-5">{n.label}</p>
                <p className="truncate text-[0.64rem] text-muted-foreground">{n.sub}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div
        aria-live="polite"
        className="mt-3 h-[104px] overflow-y-auto rounded-2xl bg-[#14112b] p-3 text-[0.68rem] leading-6 text-[#f4f2e8]"
      >
        {logs.length === 0 ? (
          <p className="text-[#8b86a8]">در انتظار اجرا…</p>
        ) : (
          logs.map((l, i) => (
            <p key={i} className="flex gap-1.5">
              <span className="text-[#8b86a8]">›</span>
              <span>{l}</span>
            </p>
          ))
        )}
      </div>

      {done && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-primary/30 bg-accent px-3.5 py-2.5">
          <span className="text-[0.68rem] font-bold text-accent-foreground">{spec.result.label}</span>
          <span className="text-[0.8rem] font-extrabold text-accent-foreground">{spec.result.value}</span>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------- docs ---------------------------------- */

function DocsDemo({ spec }: { spec: DocsSpec }) {
  const [q, setQ] = React.useState("");
  const [phase, setPhase] = React.useState<"idle" | "loading" | "answer" | "miss">("idle");
  const [hit, setHit] = React.useState<DocsSpec["answers"][number] | null>(null);
  const later = useLater();
  const answers = spec.answers;

  function ask(text: string) {
    const t = text.trim();
    if (!t || phase === "loading") return;
    setQ(t);
    setPhase("loading");
    setHit(null);
    later(700, () => {
      const found = answers.find((a) => a.q === t || a.q.includes(t) || t.includes(a.q));
      if (found) {
        setHit(found);
        setPhase("answer");
      } else {
        setPhase("miss");
      }
    });
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") ask(q);
          }}
          placeholder={spec.placeholder}
          aria-label="سؤال خودت رو بپرس"
          className="h-11 min-w-0 flex-1 rounded-full border border-border bg-white px-4 text-[0.78rem] font-semibold outline-none placeholder:text-muted-foreground/70 focus-visible:border-primary"
        />
        <button type="button" onClick={() => ask(q)} disabled={phase === "loading"} className={BTN}>
          <Search className="size-3.5" /> بپرس
        </button>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {spec.suggestions.map((s) => (
          <button key={s} type="button" onClick={() => ask(s)} disabled={phase === "loading"} className={CHIP}>
            {s}
          </button>
        ))}
      </div>

      <div className="mt-3 min-h-[150px]" aria-live="polite">
        {phase === "idle" && (
          <div className="flex h-[150px] flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-border bg-white/60 p-3 text-center text-[0.7rem] leading-6 text-muted-foreground">
            <FlatDocArt className="h-[72px] w-auto" />
            یکی از سؤال‌های نمونه رو بزن یا خودت بپرس.
          </div>
        )}
        {phase === "loading" && (
          <div className="rounded-2xl border border-border bg-white p-4">
            <p className="mb-3 text-[0.66rem] font-bold text-muted-foreground">در حال جست‌وجو در اسناد…</p>
            <div className="space-y-2">
              <i className="block h-2.5 w-11/12 animate-pulse rounded-full bg-muted" />
              <i className="block h-2.5 w-9/12 animate-pulse rounded-full bg-muted" />
              <i className="block h-2.5 w-10/12 animate-pulse rounded-full bg-muted" />
            </div>
          </div>
        )}
        {phase === "answer" && hit && (
          <div className="rounded-2xl border border-border bg-white p-4">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[0.62rem] font-bold text-accent-foreground">
              <Sparkles className="size-3" /> پاسخ از اسناد خودت
            </p>
            <p className="mt-2.5 text-[0.78rem] font-semibold leading-8">{hit.a}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {hit.sources.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[0.63rem] font-bold text-muted-foreground"
                >
                  <FileText className="size-2.5 shrink-0" /> {s}
                </span>
              ))}
            </div>
          </div>
        )}
        {phase === "miss" && (
          <div className="rounded-2xl border border-dashed border-border bg-white p-4 text-[0.72rem] leading-7 text-muted-foreground">
            این سؤال تو دموی کوچیک نیست. تو نسخهٔ واقعی، ایجنت از روی اسناد و قوانین خودت جواب می‌ده و
            منبع هر جواب رو هم می‌ذاره.
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------- generate -------------------------------- */

function GenerateDemo({ spec }: { spec: GenSpec }) {
  const [sel, setSel] = React.useState(spec.options[0]);
  const [out, setOut] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const later = useLater();
  const options = spec.options;
  const outputs = spec.outputs;

  const pick = React.useCallback(
    (o: string) => {
      setSel(o);
      setBusy(true);
      setOut(null);
      setCopied(false);
      later(550, () => {
        setOut(outputs[o] ?? "");
        setBusy(false);
      });
    },
    [later, outputs]
  );

  React.useEffect(() => {
    const t = window.setTimeout(() => pick(options[0]), 60);
    return () => window.clearTimeout(t);
  }, [pick, options]);

  async function copy() {
    if (!out) return;
    try {
      await navigator.clipboard.writeText(out);
      setCopied(true);
      later(1500, () => setCopied(false));
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.72rem] font-extrabold">{spec.label}</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[0.62rem] font-bold text-accent-foreground">
          <Sparkles className="size-3" /> {spec.badge}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => pick(o)}
            aria-pressed={sel === o}
            className={
              sel === o
                ? "rounded-full border border-primary bg-primary px-3 py-1.5 text-[0.68rem] font-bold text-white"
                : CHIP
            }
          >
            {o}
          </button>
        ))}
      </div>

      <div className="relative mt-3 min-h-[124px] rounded-2xl border border-border bg-white p-4">
        {busy ? (
          <div className="space-y-2 pt-1">
            <i className="block h-2.5 w-11/12 animate-pulse rounded-full bg-muted" />
            <i className="block h-2.5 w-10/12 animate-pulse rounded-full bg-muted" />
            <i className="block h-2.5 w-7/12 animate-pulse rounded-full bg-muted" />
          </div>
        ) : (
          <p key={sel} className="step-swap pe-14 text-[0.8rem] font-semibold leading-8">
            {out}
          </p>
        )}
        <button
          type="button"
          onClick={copy}
          disabled={busy || !out}
          className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-full border border-border bg-white px-2 py-1 text-[0.6rem] font-bold text-muted-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-40"
        >
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          {copied ? "کپی شد" : "کپی"}
        </button>
      </div>
      <p className="mt-2 text-[0.64rem] text-muted-foreground">
        این یه خروجی نمونه‌ست؛ تو نسخهٔ واقعی با موضوع و لحن خودت تولید می‌شه.
      </p>
    </div>
  );
}

/* -------------------------------- calendar -------------------------------- */

function CalendarDemo({ spec }: { spec: CalSpec }) {
  const [done, setDone] = React.useState<Record<string, boolean>>({});
  const total = spec.days.reduce((n, d) => n + d.items.length, 0);
  const doneCount = Object.values(done).filter(Boolean).length;

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-extrabold">{spec.title}</p>
        <span className="text-[0.64rem] font-bold text-muted-foreground">
          {faNum(doneCount)} از {faNum(total)} منتشر شد
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        {spec.days.map((d) => (
          <div key={d.day} className="rounded-2xl border border-border bg-white p-2.5">
            <p className="mb-1.5 text-[0.72rem] font-extrabold">{d.day}</p>
            <div className="grid gap-1.5">
              {d.items.map((it) => {
                const key = `${d.day}|${it.platform}|${it.text}`;
                const isDone = !!done[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDone((x) => ({ ...x, [key]: !x[key] }))}
                    aria-pressed={isDone}
                    className={`rounded-xl border px-2 py-1.5 text-start transition-colors duration-150 ${
                      isDone
                        ? "border-transparent bg-accent text-accent-foreground"
                        : "border-border bg-white hover:border-primary"
                    }`}
                  >
                    <span className="flex items-center gap-1.5 text-[0.58rem] font-bold text-muted-foreground">
                      <PlatformMark platform={it.platform} className="size-5" />
                      {isDone && <Check className="size-2.5 shrink-0 text-primary" />}
                      {it.platform}
                    </span>
                    <span
                      className={`mt-0.5 block text-[0.66rem] font-bold leading-5 ${
                        isDone ? "line-through opacity-70" : ""
                      }`}
                    >
                      {it.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2.5 text-[0.64rem] text-muted-foreground">
        روی هر پست بزن تا «منتشر شد» علامت بخوره.
      </p>
    </div>
  );
}

/* ---------------------------------- stats --------------------------------- */

function StatsDemo({ spec }: { spec: MetricsSpec | TableSpec | FeedSpec | StatusSpec }) {
  if (spec.variant === "metrics") {
    return (
      <div className="mx-auto w-full max-w-lg">
        <p className="mb-2 text-sm font-extrabold">{spec.title}</p>
        <div className="grid grid-cols-3 gap-2">
          {spec.metrics.map((m, i) => {
            const tile = metricTile(m.label, i);
            return (
              <div key={m.label} className="rounded-2xl border border-border bg-white p-2.5">
                <span
                  className={`mb-1.5 flex size-7 items-center justify-center rounded-lg ${tile.bg} ${tile.fg}`}
                >
                  {tile.node}
                </span>
                <p className="text-[0.62rem] text-muted-foreground">{m.label}</p>
                <p className="mt-1 text-base font-black leading-6">{m.value}</p>
                {m.delta && <p className="mt-0.5 text-[0.6rem] font-bold text-[#1c7a43]">{m.delta}</p>}
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex h-[108px] items-end gap-1.5 rounded-2xl border border-border bg-white p-3">
          {spec.bars.map((b, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <i
                className="block w-full rounded-t-md"
                style={{
                  height: Math.round(b.value * 0.66),
                  background: i === spec.bars.length - 1 ? "var(--pink)" : "var(--primary)",
                }}
              />
              <span className="text-[0.56rem] font-bold text-muted-foreground">{b.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-[0.68rem] leading-6 text-muted-foreground">{spec.note}</p>
      </div>
    );
  }

  if (spec.variant === "table") {
    return (
      <div className="mx-auto w-full max-w-lg">
        <p className="mb-2 text-sm font-extrabold">{spec.title}</p>
        <div className="overflow-hidden rounded-2xl border border-border bg-white">
          <table className="w-full text-[0.68rem]">
            <thead>
              <tr className="border-b border-border bg-surface text-[0.6rem] text-muted-foreground">
                {spec.columns.map((c, i) => (
                  <th key={c} className={`px-2.5 py-2 font-bold ${i === 0 ? "text-start" : "text-center"}`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {spec.rows.map((r, ri) => (
                <tr
                  key={ri}
                  className={`border-b border-dashed border-border last:border-0 ${r.hot ? "bg-accent" : ""}`}
                >
                  {r.cells.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`px-2.5 py-2.5 ${
                        ci === 0 ? "font-extrabold" : "text-center font-semibold text-muted-foreground"
                      }`}
                    >
                      {ci === 0 ? (
                        <span className="flex items-center gap-2">
                          <FlatLogo name={cell} className="size-6" />
                          {cell}
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2.5 text-[0.68rem] leading-6 text-muted-foreground">{spec.note}</p>
      </div>
    );
  }

  if (spec.variant === "feed") {
    return (
      <div className="mx-auto w-full max-w-lg">
        <p className="mb-2 text-sm font-extrabold">{spec.title}</p>
        <ul className="grid gap-2">
          {spec.items.map((it, i) => (
            <li key={i} className="flex gap-2.5 rounded-2xl border border-border bg-white p-3">
              <PlatformMark platform={it.source} className="size-8" />
              <div className="min-w-0">
                <div className="mb-0.5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-surface px-2 py-0.5 text-[0.58rem] font-bold text-muted-foreground">
                    {it.source}
                  </span>
                  <i
                    className={`size-1.5 shrink-0 rounded-full ${
                      it.tone === "pos" ? "bg-[#2fbf71]" : it.tone === "neg" ? "bg-pink" : "bg-border"
                    }`}
                  />
                  <span className="text-[0.58rem] text-muted-foreground">{it.meta}</span>
                </div>
                <p className="text-[0.72rem] font-semibold leading-6">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <p className="mb-2 text-sm font-extrabold">{spec.title}</p>
      <div className="grid gap-2 sm:grid-cols-3">
        {spec.services.map((s, i) => {
          const tone = TILE_TONES[i % TILE_TONES.length];
          return (
          <div key={s.name} className="rounded-2xl border border-border bg-white p-3">
            <div className="flex items-center gap-2">
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-xl ${tone.bg} ${tone.fg}`}
              >
                {statusTile(s.name)}
              </span>
              <p className="truncate text-[0.72rem] font-extrabold">{s.name}</p>
              <i
                className={`ms-auto size-2 shrink-0 rounded-full ${
                  s.state === "ok" ? "bg-[#2fbf71]" : "bg-[#f2a93b]"
                }`}
              />
            </div>
            <p className="mt-1.5 text-base font-black leading-6">
              {s.uptime}
              <span className="ms-1.5 text-[0.58rem] font-semibold text-muted-foreground">آپتایم ۳۰ روز</span>
            </p>
          </div>
          );
        })}
      </div>
      <div className="mt-3 flex h-12 items-end gap-1 rounded-2xl border border-border bg-white p-2.5">
        {spec.bars.map((b, i) => (
          <i
            key={i}
            className="block flex-1 rounded-sm"
            style={{
              height: `${Math.round(b * 100)}%`,
              background: b < 0.9 ? "#f2a93b" : "var(--primary)",
              opacity: b < 0.9 ? 1 : 0.75,
            }}
          />
        ))}
      </div>
      <p className="mt-2.5 text-[0.68rem] leading-6 text-muted-foreground">{spec.note}</p>
    </div>
  );
}

/* -------------------------------- showcase -------------------------------- */

function patternBg(fg: string, p: TilesSpec["items"][number]["pattern"]) {
  if (p === "dots") {
    return `radial-gradient(circle at 25% 25%, ${fg}33 2px, transparent 2.6px) 0 0/16px 16px`;
  }
  if (p === "stripes") {
    return `repeating-linear-gradient(45deg, ${fg}22 0 5px, transparent 5px 14px)`;
  }
  return `repeating-radial-gradient(circle at 100% 0, ${fg}26 0 7px, transparent 7px 17px)`;
}

function ShowcaseDemo({
  spec,
}: {
  spec: TilesSpec | StorySpec | BrowserSpec | MembershipSpec | MediakitSpec | CheckoutSpec;
}) {
  const [off, setOff] = React.useState(0);
  const [active, setActive] = React.useState(0);
  const [sent, setSent] = React.useState(false);
  const [joined, setJoined] = React.useState(false);
  const [mktSent, setMktSent] = React.useState(false);
  const [bought, setBought] = React.useState(false);

  if (spec.variant === "tiles") {
    const items = spec.items.map((_, i) => spec.items[(i + off) % spec.items.length]);
    return (
      <div className="mx-auto w-full max-w-lg">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-sm font-extrabold">{spec.title}</p>
          <button type="button" onClick={() => setOff((o) => o + 1)} className={CHIP}>
            <RotateCcw className="me-1 inline size-3" /> تغییر طرح
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {items.map((it, i) => (
            <div
              key={i}
              className="step-swap flex h-24 items-end rounded-2xl p-2.5 text-[0.7rem] font-black"
              style={{ background: it.bg, backgroundImage: patternBg(it.fg, it.pattern), color: it.fg }}
            >
              {it.label}
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-[0.64rem] text-muted-foreground">
          نمونهٔ طرح‌های برند؛ با هویت بصری و رنگ‌های خودت بازتولید می‌شه.
        </p>
      </div>
    );
  }

  if (spec.variant === "storyboard") {
    return (
      <div className="mx-auto w-full max-w-lg">
        <p className="mb-2 text-sm font-extrabold">{spec.title}</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {spec.frames.map((f, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={`rounded-2xl border-2 p-1.5 text-start transition-colors duration-150 ${
                active === i ? "border-primary bg-white" : "border-transparent bg-white/60 hover:border-border"
              }`}
            >
              <div className="flex aspect-[9/16] flex-col justify-between rounded-xl bg-[#14112b] p-2 text-[#f4f2e8]">
                <span className="self-start rounded-full bg-white/15 px-1.5 py-0.5 text-[0.52rem] font-bold">
                  {f.dur}
                </span>
                <span className="mx-auto flex size-7 items-center justify-center rounded-full bg-white/15">
                  <Play className="size-3 fill-current" />
                </span>
                <span className="text-[0.6rem] font-bold leading-5">{f.text}</span>
              </div>
              <span className="mt-1.5 block px-0.5 text-[0.6rem] font-bold text-muted-foreground">{f.tag}</span>
            </button>
          ))}
        </div>
        <p className="mt-2.5 text-[0.64rem] text-muted-foreground">
          این یه استوری‌بورد نمونه‌ست؛ فریم‌ها بعداً با AI یا تصویر خودت پر می‌شن.
        </p>
      </div>
    );
  }

  if (spec.variant === "browser") {
    return (
      <div className="mx-auto w-full max-w-lg">
        <div className="overflow-hidden rounded-2xl border border-border bg-white">
          <div className="flex items-center gap-1.5 border-b border-border bg-surface px-3 py-2">
            <i className="size-2 rounded-full bg-pink" />
            <i className="size-2 rounded-full bg-[#f2a93b]" />
            <i className="size-2 rounded-full bg-[#2fbf71]" />
            <span className="mx-auto max-w-[70%] truncate rounded-full bg-white px-3 py-0.5 text-[0.6rem] font-semibold text-muted-foreground">
              {spec.url}
            </span>
          </div>
          <div className="p-4">
            <p className="text-[0.6rem] font-bold text-primary">{spec.title}</p>
            <p className="mt-1.5 text-base font-black leading-7">{spec.headline}</p>
            <p className="mt-1 text-[0.72rem] leading-6 text-muted-foreground">{spec.sub}</p>
            <button
              type="button"
              onClick={() => setSent(true)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[0.7rem] font-bold text-white shadow-[0_3px_0_var(--primary-deep)] transition-transform active:translate-y-0.5 active:shadow-none"
            >
              {sent ? (
                <>
                  <Check className="size-3.5" /> ثبت شد
                </>
              ) : (
                spec.cta
              )}
            </button>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {spec.sections.map((s) => (
                <div key={s} className="rounded-xl border border-dashed border-border p-1.5">
                  <FlatPageArt name={s} className="mb-1.5" />
                  <span className="block text-[0.58rem] font-bold text-muted-foreground">{s}</span>
                </div>
              ))}
            </div>
            {sent && (
              <p className="mt-3 rounded-xl bg-accent px-3 py-2 text-[0.66rem] font-bold text-accent-foreground">
                درخواستت ثبت شد؛ فرم به تلگرام تیم هم وصل شد.
              </p>
            )}
          </div>
        </div>
        <p className="mt-2 text-[0.64rem] text-muted-foreground">نمونهٔ ساخت‌وساز؛ محتوا و رنگ با برند خودت.</p>
      </div>
    );
  }

  if (spec.variant === "membership") {
    return (
      <div className="mx-auto w-full max-w-md">
        <div className="rounded-2xl border border-border bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <GhostBadge className="size-10 rounded-xl" />
              <p className="text-sm font-extrabold">{spec.club}</p>
            </div>
            <span className="rounded-full bg-accent px-2.5 py-1 text-[0.62rem] font-bold text-accent-foreground">
              عضویت ماهانه
            </span>
          </div>
          <ul className="mt-3 grid gap-2">
            {spec.perks.map((p) => (
              <li key={p} className="flex items-center gap-2 text-[0.74rem] font-semibold">
                <Check className="size-3.5 shrink-0 text-primary" /> {p}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.8rem] font-extrabold">{spec.price}</p>
          {joined ? (
            <p className="mt-3 rounded-xl bg-accent px-3 py-2 text-[0.7rem] font-bold text-accent-foreground">
              {spec.joinedLabel} · عضو #۰۴۸۲
            </p>
          ) : (
            <button type="button" onClick={() => setJoined(true)} className={`${BTN} mt-3`}>
              عضو شو
            </button>
          )}
        </div>
      </div>
    );
  }

  if (spec.variant === "mediakit") {
    return (
      <div className="mx-auto w-full max-w-md">
        <div className="rounded-2xl border border-border bg-white p-4">
          <div className="flex items-center gap-2.5">
            <FlatPerson name={spec.name} className="size-10" />
            <div>
              <p className="text-sm font-extrabold">{spec.name}</p>
              <div className="mt-1 flex items-center gap-1.5">
                <PlatformMark platform="اینستاگرام" className="size-5" />
                <PlatformMark platform="یوتیوب" className="size-5" />
                <PlatformMark platform="تلگرام" className="size-5" />
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {spec.stats.map((s) => (
              <div key={s.label} className="rounded-xl bg-surface p-2.5 text-center">
                <p className="text-sm font-black leading-6">{s.value}</p>
                <p className="text-[0.58rem] text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
          <dl className="mt-3 grid gap-1.5">
            {spec.rates.map((r) => (
              <div
                key={r.label}
                className="flex items-center justify-between border-b border-dashed border-border pb-1.5 last:border-0 last:pb-0"
              >
                <dt className="text-[0.7rem] text-muted-foreground">{r.label}</dt>
                <dd className="text-[0.72rem] font-extrabold">{r.price}</dd>
              </div>
            ))}
          </dl>
          {mktSent ? (
            <p className="mt-3 rounded-xl bg-accent px-3 py-2 text-[0.7rem] font-bold text-accent-foreground">
              ارسال شد ✓ برندها پاسخ می‌دن.
            </p>
          ) : (
            <button type="button" onClick={() => setMktSent(true)} className={`${BTN} mt-3`}>
              ارسال مدیاکیت به برند
            </button>
          )}
        </div>
      </div>
    );
  }

  // checkout
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-2xl border border-border bg-white p-4">
        {bought ? (
          <div className="py-2 text-center">
            <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-accent text-primary">
              <Check className="size-5" />
            </span>
            <p className="mt-3 text-sm font-extrabold leading-7">{spec.success}</p>
            <span className="mt-2 inline-block rounded-full bg-surface px-3 py-1 text-[0.62rem] font-bold text-muted-foreground">
              دسترسی فعال · شروع از داشبورد
            </span>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <FlatProduct kind="course" className="size-12" />
              <p className="text-sm font-extrabold">{spec.product}</p>
            </div>
            <ul className="mt-3 grid gap-2">
              {spec.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 text-[0.74rem] font-semibold">
                  <Check className="size-3.5 shrink-0 text-primary" /> {b}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.86rem] font-black">{spec.price}</p>
            <button type="button" onClick={() => setBought(true)} className={`${BTN} mt-3`}>
              خرید و شروع
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------- geo ---------------------------------- */

function splitByBrand(text: string, brand: string) {
  const out: { text: string; hit: boolean }[] = [];
  let rest = text;
  let i = rest.indexOf(brand);
  while (rest && i !== -1) {
    if (i > 0) out.push({ text: rest.slice(0, i), hit: false });
    out.push({ text: brand, hit: true });
    rest = rest.slice(i + brand.length);
    i = rest.indexOf(brand);
  }
  if (rest) out.push({ text: rest, hit: false });
  return out;
}

function GeoDemo({ spec }: { spec: GeoSpec }) {
  const [after, setAfter] = React.useState(false);
  const text = after ? spec.after : spec.before;
  const parts = splitByBrand(text, spec.brand);
  const score = after ? 84 : 12;

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.7rem] font-extrabold text-muted-foreground">پرسش کاربر از هوش مصنوعی</p>
        <div className="flex rounded-full border border-border bg-white p-0.5 text-[0.62rem] font-bold">
          <button
            type="button"
            onClick={() => setAfter(false)}
            aria-pressed={!after}
            className={`rounded-full px-2.5 py-1 transition-colors duration-150 ${
              !after ? "bg-foreground text-white" : "text-muted-foreground"
            }`}
          >
            قبل
          </button>
          <button
            type="button"
            onClick={() => setAfter(true)}
            aria-pressed={after}
            className={`rounded-full px-2.5 py-1 transition-colors duration-150 ${
              after ? "bg-primary text-white" : "text-muted-foreground"
            }`}
          >
            بعد
          </button>
        </div>
      </div>

      <div className="rounded-2xl rounded-se-md bg-primary px-3.5 py-2.5 text-[0.78rem] font-semibold leading-6 text-white">
        {spec.question}
      </div>

      <div className="mt-2.5 rounded-2xl rounded-ss-md border border-border bg-white p-3.5">
        <p key={after ? "after" : "before"} className="step-swap text-[0.8rem] leading-8">
          {parts.map((p, i) =>
            p.hit ? (
              <mark key={i} className="rounded-md bg-pink/25 px-1 font-extrabold text-foreground">
                {p.text}
              </mark>
            ) : (
              <span key={i}>{p.text}</span>
            )
          )}
        </p>
        {after ? (
          <>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {spec.sources.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[0.62rem] font-bold text-muted-foreground"
                >
                  <Link2 className="size-2.5 shrink-0" /> {s}
                </span>
              ))}
            </div>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#e6f6ec] px-2.5 py-1 text-[0.64rem] font-bold text-[#17703c]">
              <Check className="size-3" /> برند تو در پاسخ استناد شد
            </p>
          </>
        ) : (
          <p className="mt-3 text-[0.64rem] font-bold text-muted-foreground">برند تو جایی ذکر نشد ✗</p>
        )}
      </div>

      <div className="mt-3 flex items-center gap-3">
        <span className="shrink-0 text-[0.66rem] font-bold text-muted-foreground">سهم دیده‌شدن</span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
          <i
            className="block h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${score}%` }}
          />
        </div>
        <span className="w-9 text-end text-[0.7rem] font-black">{faNum(score)}٪</span>
      </div>
    </div>
  );
}

/* -------------------------------- pipeline -------------------------------- */

function PipelineDemo({ spec }: { spec: PipeSpec }) {
  const [step, setStep] = React.useState(-1);
  const [done, setDone] = React.useState(false);
  const [running, setRunning] = React.useState(false);
  const later = useLater();
  const steps = spec.steps;

  const start = React.useCallback(() => {
    setStep(-1);
    setDone(false);
    setRunning(true);
    steps.forEach((_, i) => later(400 + i * 620, () => setStep(i)));
    later(400 + steps.length * 620 + 350, () => {
      setRunning(false);
      setDone(true);
    });
  }, [later, steps]);

  React.useEffect(() => {
    const t = window.setTimeout(start, 60);
    return () => window.clearTimeout(t);
  }, [start]);

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-extrabold">{spec.title}</p>
        <button type="button" onClick={start} disabled={running} className={BTN}>
          <Play className="size-3 fill-current" /> {running ? "در حال اجرا…" : spec.action}
        </button>
      </div>

      <ol className="grid gap-2">
        {steps.map((s, i) => {
          const isDone = i <= step;
          return (
            <li
              key={s.label}
              className={`flex items-start gap-2.5 rounded-2xl border p-2.5 transition-colors duration-200 ${
                isDone ? "border-primary bg-white" : "border-border bg-white/60"
              }`}
            >
              <span
                className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[0.62rem] font-black transition-colors duration-200 ${
                  isDone ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                }`}
              >
                {isDone ? <Check className="size-3" /> : faNum(i + 1)}
              </span>
              <div className="min-w-0">
                <p className="text-[0.76rem] font-extrabold leading-6">{s.label}</p>
                {isDone && (
                  <p className="step-swap text-[0.66rem] leading-6 text-muted-foreground">{s.detail}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {done && (
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-2xl bg-accent px-3.5 py-2.5 text-[0.74rem] font-extrabold text-accent-foreground">
          <Check className="size-3.5" /> {spec.outcome}
        </p>
      )}
    </div>
  );
}

/* ---------------------------------- inbox --------------------------------- */

function InboxDemo({ spec }: { spec: InboxSpec }) {
  const [open, setOpen] = React.useState<number | null>(0);
  const [status, setStatus] = React.useState<Record<number, "accepted" | "declined">>({});
  const pending = spec.requests.filter((_, i) => !status[i]).length;

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-extrabold">{spec.title}</p>
        <span className="rounded-full bg-accent px-2.5 py-1 text-[0.62rem] font-bold text-accent-foreground">
          {faNum(pending)} درخواست بی‌پاسخ
        </span>
      </div>

      <ul className="grid gap-2">
        {spec.requests.map((r, i) => {
          const isOpen = open === i;
          const st = status[i];
          return (
            <li key={r.brand} className="rounded-2xl border border-border bg-white">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-2.5 p-2.5 text-start"
              >
                <FlatLogo name={r.brand} className="size-8" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.76rem] font-extrabold leading-6">{r.brand}</span>
                  <span className="block truncate text-[0.64rem] text-muted-foreground">
                    {r.type} · {r.budget}
                  </span>
                </span>
                {st && (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[0.6rem] font-bold ${
                      st === "accepted"
                        ? "bg-[#e6f6ec] text-[#17703c]"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {st === "accepted" ? "قبول شد" : "رد شد"}
                  </span>
                )}
                <ChevronDown
                  className={`size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="step-swap border-t border-dashed border-border p-3">
                  <p className="text-[0.72rem] leading-6 text-muted-foreground">{r.note}</p>
                  {!st ? (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setStatus((x) => ({ ...x, [i]: "accepted" }))}
                        className="rounded-full bg-primary px-3 py-1.5 text-[0.66rem] font-bold text-white shadow-[0_2px_0_var(--primary-deep)] active:translate-y-0.5 active:shadow-none"
                      >
                        قبول و پاسخ خودکار
                      </button>
                      <button
                        type="button"
                        onClick={() => setStatus((x) => ({ ...x, [i]: "declined" }))}
                        className={CHIP}
                      >
                        رد کردن
                      </button>
                    </div>
                  ) : st === "accepted" ? (
                    <p className="mt-2.5 inline-flex items-start gap-1.5 rounded-xl bg-accent px-3 py-2 text-[0.7rem] font-bold leading-6 text-accent-foreground">
                      <Sparkles className="mt-1 size-3 shrink-0" /> {spec.reply}
                    </p>
                  ) : (
                    <p className="mt-2.5 text-[0.68rem] text-muted-foreground">
                      رد شد و برند پیام «فعلاً ظرفیت ندارم» گرفت.
                    </p>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------- dispatcher ------------------------------- */

export function ServiceDemo({ spec }: { spec: DemoSpec }) {
  switch (spec.kind) {
    case "chat":
      return <ChatDemo spec={spec} />;
    case "voice":
      return <VoiceDemo spec={spec} />;
    case "workflow":
      return <WorkflowDemo spec={spec} />;
    case "docs":
      return <DocsDemo spec={spec} />;
    case "generate":
      return <GenerateDemo spec={spec} />;
    case "calendar":
      return <CalendarDemo spec={spec} />;
    case "stats":
      return <StatsDemo spec={spec} />;
    case "showcase":
      return <ShowcaseDemo spec={spec} />;
    case "geo":
      return <GeoDemo spec={spec} />;
    case "pipeline":
      return <PipelineDemo spec={spec} />;
    case "inbox":
      return <InboxDemo spec={spec} />;
    case "miniapp":
      return (
        <div className="flex justify-center py-1">
          <MiniAppDemo />
        </div>
      );
    default:
      return null;
  }
}