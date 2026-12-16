export type Role = "creator" | "business";

export type Profile = {
  name: string;
  email: string;
  role: Role;
  answers: Record<string, string>;
  createdAt: string;
};

export type Order = {
  id: number;
  subject: string;
  name: string;
  contact: string;
  desc: string;
  date: string;
};

export type Checks = {
  account: boolean;
  answers: boolean;
  review: boolean;
  request: boolean;
};

export type Service = {
  id: string;
  title: string;
  desc: string;
  icon: string;
  tag: string;
};

export type Question = {
  id: string;
  title: string;
  hint: string;
  options: string[];
};

export const DEFAULT_CHECKS: Checks = {
  account: false,
  answers: false,
  review: false,
  request: false,
};

export const SERVICES: Service[] = [
  {
    id: "telegram",
    title: "مینی‌اپ تلگرامی",
    desc: "برای کسب و کارهای اینستاگرامی: کاتالوگ، سبد خرید و فروش خودکار داخل تلگرام. مشتری از پیج می‌آد، سفارش می‌ده و پرداخت می‌کنه — بدون اینکه تو درگیر باشی.",
    icon: "bag",
    tag: "فروش خودکار",
  },
  {
    id: "automation",
    title: "اتوماسیون کسب و کار",
    desc: "پاسخ خودکار به پیام‌ها، ثبت سفارش و کارهای تکراری — تا وقتت رو برای تصمیم‌های مهم بگذرانی.",
    icon: "workflow",
    tag: "برای کسب و کارها",
  },
  {
    id: "content",
    title: "تولید محتوا",
    desc: "پست، اسکریپت، کپشن و تقویم محتوایی با لحن خودت. نه متن‌های کلیشه‌ای، نه حرف‌های تو خالی.",
    icon: "pen",
    tag: "برای کریتورها و برندها",
  },
  {
    id: "social",
    title: "سوشال منیجر",
    desc: "مدیریت صفحات، زمان‌بندی انتشار و تحویل منظم محتوا — حتی وقتی خودت سر کار دیگه‌ای.",
    icon: "share",
    tag: "مدیریت شبکه‌ها",
  },
  {
    id: "deals",
    title: "مدیر درخواست‌های تبلیغاتی",
    desc: "برای اینفلوئنسرها: دریافت، غربال و پیگیری همکاری‌ها در یه جای واحد. دیگه پیغامی گم نمی‌شود.",
    icon: "messages",
    tag: "برای کریتورها",
  },
  {
    id: "legal",
    title: "کتابخانه و ایجنت حقوقی",
    desc: "برای وکلا: آرشیو شخصی قوانین و ایجنتی که در بین تبصره‌ها دقیقاً چیزی را که دنبالشی پیدا می‌کند.",
    icon: "book",
    tag: "برای حرفه‌های تخصصی",
  },
  {
    id: "custom",
    title: "ایجنت سفارشی",
    desc: "هر کاری که تو ذهنت هست، از ایده تا اجرا براه می‌اندازیم.",
    icon: "wand",
    tag: "سفارشی",
  },
];

export const QUESTIONS: Record<Role, Question[]> = {
  creator: [
    {
      id: "platform",
      title: "پلتفرم اصلیت کجاست؟",
      hint: "جایی که بیشتر وقتت رو می‌گذرانی",
      options: ["اینستاگرام", "یوتیوب", "تیک تاک", "X / توییتر", "تلگرام"],
    },
    {
      id: "challenge",
      title: "بزرگ‌ترین چالشت چیه؟",
      hint: "یه گزینه رو انتخاب کن",
      options: ["تولید محتوا", "مدیریت پیام و همکاری‌ها", "رشد فالوور", "کمبود زمان"],
    },
  ],
  business: [
    {
      id: "field",
      title: "کسب و کارت تو چه حوزه‌ایه؟",
      hint: "نزدیک‌ترین گزینه رو بگیر",
      options: ["فروشگاه و تجارت الکترونیک", "خدمات و استارتاپ", "حقوقی و مشاوره", "آموزش و دوره", "سایر"],
    },
    {
      id: "goal",
      title: "اولین کاری که می‌خوای خودکار کنی چیه؟",
      hint: "قرار نیست الان تصمیم نهایی بگیری",
      options: ["پاسخ به مشتریان", "فروش و سفارش", "تولید محتوا", "مدیریت تیم و گزارش‌ها"],
    },
  ],
};

export const ROLE_LABEL: Record<Role, string> = {
  creator: "کریتور / اینفلوئنسر",
  business: "صاحب کسب و کار",
};

export function recommend(profile: Profile): Service[] {
  const a = profile.answers ?? {};
  const score: Record<string, number> = Object.fromEntries(SERVICES.map((s) => [s.id, 0]));
  const add = (id: string, n: number) => {
    if (id in score) score[id] += n;
  };

  if (profile.role === "creator") {
    ["content", "deals", "social"].forEach((id) => add(id, 2));
    if (a.platform === "تلگرام") add("telegram", 4);
    if (a.platform === "اینستاگرام") add("telegram", 2);
    if (a.platform === "یوتیوب") add("content", 2);
    if (a.challenge === "تولید محتوا") add("content", 4);
    if (a.challenge === "مدیریت پیام و همکاری‌ها") {
      add("deals", 5);
      add("automation", 2);
    }
    if (a.challenge === "رشد فالوور") {
      add("social", 4);
      add("content", 1);
    }
    if (a.challenge === "کمبود زمان") {
      add("automation", 4);
      add("social", 1);
    }
  } else {
    ["automation", "telegram", "social"].forEach((id) => add(id, 2));
    if (a.field === "فروشگاه و تجارت الکترونیک") {
      add("telegram", 4);
      add("automation", 2);
    }
    if (a.field === "خدمات و استارتاپ") add("automation", 4);
    if (a.field === "حقوقی و مشاوره") {
      add("legal", 8);
      add("automation", 1);
    }
    if (a.field === "آموزش و دوره") {
      add("content", 3);
      add("social", 2);
    }
    if (a.goal === "پاسخ به مشتریان") add("automation", 4);
    if (a.goal === "فروش و سفارش") add("telegram", 4);
    if (a.goal === "تولید محتوا") {
      add("content", 4);
      add("social", 2);
    }
    if (a.goal === "مدیریت تیم و گزارش‌ها") {
      add("automation", 3);
      add("custom", 2);
    }
  }

  return SERVICES.slice().sort((x, y) => score[y.id] - score[x.id]).slice(0, 3);
}

export type Tool = {
  title: string;
  desc: string;
  service: string;
  icon: string;
};

export function toolsFor(profile: Profile): Tool[] {
  if (profile.role === "creator") {
    return [
      { title: "مدیر درخواست‌های تبلیغاتی", desc: "همکاری‌ها رو یه جا پیگیری کن", service: "deals", icon: "messages" },
      { title: "تقویم محتوای هفتگی", desc: "پست‌های هفته رو آماده کن", service: "content", icon: "pen" },
      { title: "ربات پاسخگوی پیج", desc: "پیغام‌ها خودکار جواب بگیرن", service: "automation", icon: "workflow" },
    ];
  }
  if (profile.answers?.field === "حقوقی و مشاوره") {
    return [
      { title: "کتابخانه شخصی قوانین", desc: "همه منابعی که باید، یه جا", service: "legal", icon: "book" },
      { title: "ایجنت جستجوی تبصره‌ها", desc: "جواب دقیق، با منبع", service: "legal", icon: "book" },
      { title: "خلاصه‌سازی پرونده", desc: "گزارش و یادداشت خودکار", service: "automation", icon: "workflow" },
    ];
  }
  return [
    { title: "مینی اپ فروش تلگرام", desc: "فروش خودکار، حتی شب‌ها", service: "telegram", icon: "bag" },
    { title: "اتوماسیون پاسخ مشتری", desc: "پیام‌ها بی‌جواب نمی‌مانند", service: "automation", icon: "workflow" },
    { title: "سوشال منیجر", desc: "صفحاتت همیشه زنده باشن", service: "social", icon: "share" },
  ];
}

export function faNum(n: number): string {
  try {
    return new Intl.NumberFormat("fa-IR").format(n);
  } catch {
    return String(n);
  }
}

export function faDate(): string {
  try {
    return new Date().toLocaleDateString("fa-IR", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function serviceById(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}
