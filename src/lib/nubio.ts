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
    desc: "برای کسب‌وکارهای اینستاگرامی: کاتالوگ، سبد خرید و پرداخت داخل تلگرام. مشتری از پیج می‌آد، سفارش می‌ده و حساب می‌کنه — بدون اینکه تو درگیر باشی.",
    icon: "bag",
    tag: "فروش خودکار",
  },
  {
    id: "automation",
    title: "اتوماسیون کسب‌وکار",
    desc: "پاسخ خودکار به پیام‌ها، ثبت سفارش و کارهای تکراری؛ تا وقتت رو بذاری روی تصمیم‌های مهم، نه جواب دادن به «سلام».",
    icon: "workflow",
    tag: "برای کسب‌وکارها",
  },
  {
    id: "content",
    title: "تولید محتوا",
    desc: "پست، کپشن، اسکریپت و تقویم محتوا با لحن خودت. نه متن کلیشه‌ای، نه حرف تو خالی.",
    icon: "pen",
    tag: "برای کریتورها و برندها",
  },
  {
    id: "social",
    title: "سوشال منیجر",
    desc: "صفحه‌هات رو منظم می‌چینیم: زمان‌بندی انتشار، تحویل محتوای هفتگی و گزارش ماهانه — حتی وقتی خودت درگیر کاری.",
    icon: "share",
    tag: "مدیریت شبکه‌ها",
  },
  {
    id: "deals",
    title: "مدیر درخواست‌های تبلیغاتی",
    desc: "برای اینفلوئنسرها: درخواست‌های تبلیغاتی از اینباکس و دایرکت جمع می‌شه، غربال می‌شه و پیگیری — دیگه پیامی گم نمی‌شه.",
    icon: "messages",
    tag: "برای کریتورها",
  },
  {
    id: "legal",
    title: "کتابخانه و ایجنت حقوقی",
    desc: "برای وکلا: آرشیو شخصی قوانین و تبصره‌ها + ایجنتی که با یه سؤال، ماده و تبصرهٔ مرتبط رو با منبع پیدا می‌کنه.",
    icon: "book",
    tag: "برای حرفه‌های تخصصی",
  },
  {
    id: "custom",
    title: "ایجنت سفارشی",
    desc: "هر ایده‌ای که تو ذهنته، از صفر تا صد برات می‌سازیم — اتوماسیون، ایجنت یا ابزار سفارشی.",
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
      title: "کسب‌وکارت تو چه حوزه‌ایه؟",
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
  business: "صاحب کسب‌وکار",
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

export type CategoryService = {
  title: string;
  desc: string;
};

export type Category = {
  id: string;
  title: string;
  desc: string;
  icon: string;
  services: CategoryService[];
};

export const CATEGORIES: Category[] = [
  {
    id: "support",
    title: "پاسخگویی و فروش",
    icon: "headset",
    desc: "ایجنت‌هایی که به‌جای تیم پشتیبانی و فروش، شبانه‌روز جواب می‌دن و پیگیری می‌کنن.",
    services: [
      { title: "ایجنت پاسخگوی دایرکت اینستاگرام", desc: "جواب لحظه‌ای به دایرکت و کامنت، ارجاع به انسان و ثبت لید." },
      { title: "ایجنت پشتیبانی سایت، تلگرام و واتساپ", desc: "پاسخ از روی دانش محصول، ۲۴ ساعته و بدون صف." },
      { title: "منشی صوتی و ایجنت تماس", desc: "پاسخ به تماس‌ها، رزرو نوبت و ثبت جزئیات در سیستم." },
      { title: "ایجنت فروش و پیگیری لید", desc: "پاسخ اولیه، واجد شرایط کردن و پیگیری خودکار تا بستن فروش." },
      { title: "ایجنت سفارش‌گیری واتساپ و تلگرام", desc: "گرفتن سفارش، تأیید و ارسال به انبار یا CRM." },
      { title: "ایجنت کامیونیتی", desc: "مدیریت گروه و کانال، پاسخ سؤالات و حذف اسپم." },
      { title: "بازیابی سبد خرید رهاشده", desc: "یادآوری خودکار برای برگرداندن مشتری به پرداخت." },
      { title: "ایجنت تماس خروجی", desc: "تماس خودکار برای پیگیری سفارش، تمدید و نظرسنجی." },
    ],
  },
  {
    id: "automation",
    title: "اتوماسیون کسب‌وکار",
    icon: "workflow",
    desc: "کارهای تکراری بین ابزارها را حذف می‌کنیم؛ از ایمیل و اکسل تا CRM و حسابداری.",
    services: [
      { title: "گردش‌کار n8n و Make", desc: "اتصال ایمیل، ورق، فرم و CRM بدون کد." },
      { title: "گزارش‌های خودکار", desc: "گزارش روزانه و هفتگی فروش، مالی و عملکرد تیم." },
      { title: "استخراج داده از مدارک", desc: "خواندن فاکتور، قرارداد و فرم و ورود اطلاعات به سیستم." },
      { title: "خلاصه‌سازی جلسات", desc: "صوت به متن، صورت‌جلسه و تبدیل اقدامات به تسک." },
      { title: "اتوماسیون منابع انسانی", desc: "غربال رزومه، هماهنگی مصاحبه و آنبوردینگ." },
      { title: "اتوماسیون مالی", desc: "صدور فاکتور، یادآوری پرداخت و ثبت هزینه." },
      { title: "مدیریت پروژه خودکار", desc: "ساخت تسک از پیام و ایمیل و پیگیری سررسیدها." },
      { title: "هشدار هوشمند", desc: "اعلان موجودی، سررسید و خطا پیش از بحرانی شدن." },
    ],
  },
  {
    id: "knowledge",
    title: "ایجنت‌های تخصصی و دانشی",
    icon: "book",
    desc: "ایجنت‌هایی که از روی اسناد و قوانین خودت جواب دقیق و قابل استناد می‌دن.",
    services: [
      { title: "کتابخانه شخصی و ایجنت حقوقی", desc: "جست‌وجوی قانون، تبصره و رویه با ذکر منبع." },
      { title: "ایجنت کلینیک و پزشک", desc: "نوبت، پرسش بیمار و پیگیری درمان." },
      { title: "ایجنت مشاور املاک", desc: "لیستینگ، تطبیق بودجه و پاسخ سریع به متقاضی." },
      { title: "ایجنت آموزشی", desc: "پاسخ از روی جزوه، دوره و مستند برای دانشجو یا کارآموز." },
      { title: "ایجنت مالیاتی و حسابداری", desc: "قوانین، محاسبات و چک‌لیست‌های فصلی." },
      { title: "جست‌وجوی معنایی آرشیو", desc: "پیدا کردن سند، ایمیل و فایل با زبان طبیعی." },
      { title: "دستیار داخلی تیم", desc: "آنبوردینگ، سیاست‌ها و پاسخ سؤالات تکراری کارکنان." },
    ],
  },
  {
    id: "content",
    title: "محتوا و برند",
    icon: "pen",
    desc: "تولید محتوا با لحن برند خودت؛ از کپشن و مقاله تا کلیپ و تبلیغ.",
    services: [
      { title: "تولید محتوا با لحن برند", desc: "کپشن، اسکریپت و مقاله با صدای خودت، نه متن کلیشه‌ای." },
      { title: "تقویم محتوایی و زمان‌بندی", desc: "برنامه انتشار هفتگی و ماهانه در چند پلتفرم." },
      { title: "سوشال منیجر", desc: "مدیریت صفحات، انتشار و تحویل منظم محتوا." },
      { title: "کلیپ‌سازی از ویدیوی طولانی", desc: "تبدیل پادکست، وبینار و دوره به ریلز و شورتس." },
      { title: "محتوای بدون چهره", desc: "ویدیوی روایت‌شده برای یوتیوب و شورتس." },
      { title: "تبلیغات UGC و کریتیو", desc: "ساخت کریتیو تبلیغاتی برای تست و کمپین." },
      { title: "تصویرسازی برند با AI", desc: "تصویر، طرح و بنر با هویت بصری خودت." },
      { title: "ویدیوی معرفی و موشن", desc: "ویدیوی محصول و موشن‌گرافیک کوتاه." },
      { title: "دوبله و ترجمه محتوا", desc: "فارسی، انگلیسی و عربی با حفظ لحن." },
      { title: "خبرنامه و ایمیل مارکتینگ", desc: "تولید و ارسال خودکار خبرنامه." },
    ],
  },
  {
    id: "ecommerce",
    title: "تجارت الکترونیک",
    icon: "bag",
    desc: "از پیج اینستاگرام تا پرداخت؛ فروش رو خودکار می‌کنیم.",
    services: [
      { title: "مینی‌اپ فروش تلگرامی", desc: "کاتالوگ، سبد خرید، پرداخت و فروش خودکار." },
      { title: "فروشگاه خودکار اینستاگرام", desc: "کامنت به دایرکت به سفارش، بدون دخالت." },
      { title: "ربات ثبت سفارش و پیگیری ارسال", desc: "وضعیت سفارش را خودکار به مشتری اطلاع بده." },
      { title: "پایش قیمت و موجودی رقبا", desc: "رصد روزانه قیمت و موجودی بازار." },
      { title: "کاتالوگ هوشمند", desc: "جست‌وجوی زبانی محصولات و پیشنهاد مرتبط." },
      { title: "کمپین و پیشنهاد شخصی‌سازی‌شده", desc: "کوپن و پیشنهاد بر اساس رفتار مشتری." },
      { title: "لندینگ‌پیج و صفحه محصول", desc: "صفحه سریع و نرخ‌تبدیل‌بالا با فرم هوشمند." },
    ],
  },
  {
    id: "creator",
    title: "کریتورها و اینفلوئنسرها",
    icon: "sparkles",
    desc: "ابزارهایی که کار کریتور رو سبک‌تر و درآمدش رو منظم‌تر می‌کنن.",
    services: [
      { title: "مدیر درخواست‌های تبلیغاتی", desc: "دریافت، غربال و پیگیری همکاری‌ها در یک اینباکس." },
      { title: "مدیاکیت و نرخ‌نامه خودکار", desc: "ارسال سریع پکیج‌ها و تعرفه به برندها." },
      { title: "ایجنت کامنت و دایرکت", desc: "پاسخ خودکار به سؤالات تکراری و ارجاع همکاری‌ها." },
      { title: "باشگاه طرفداران", desc: "کانال یا گروه اشتراکی با عضویت پرداختی." },
      { title: "فروش دوره و فایل دیجیتال", desc: "درگاه پرداخت و تحویل خودکار محصول." },
      { title: "گزارش رشد و تحلیل پیج", desc: "خلاصه هفتگی رشد، تعامل و بهترین محتوا." },
      { title: "بانک ایده و تقویم محتوا", desc: "ایده‌پردازی و برنامه‌ریزی محتوای ماهانه." },
    ],
  },
  {
    id: "visibility",
    title: "دیده‌شدن و وب",
    icon: "telescope",
    desc: "در جست‌وجوی گوگل و پاسخ‌های هوش مصنوعی دیده شو و اعتماد بساز.",
    services: [
      { title: "بهینه‌سازی برای پاسخ‌های AI (GEO/AEO)", desc: "دیده و استناد شدن در ChatGPT، Gemini و Perplexity." },
      { title: "سئوی محتوایی و فنی", desc: "بهبود رتبه گوگل با ساختار و محتوای درست." },
      { title: "سایت شخصی و شرکتی", desc: "سایت سریع، فارسی و ریسپانسیو با هویت برند." },
      { title: "داشبورد شخصی و مدیریتی", desc: "یک پنل برای پیگیری درخواست‌ها و سرویس‌ها." },
      { title: "پایش شهرت برند", desc: "شنیدن شبکه‌های اجتماعی و خلاصه هفتگی." },
      { title: "پایش اخبار و بازار", desc: "خلاصه روزانه اخبار و تحولات مرتبط." },
    ],
  },
  {
    id: "ops",
    title: "زیرساخت و عملیات",
    icon: "server",
    desc: "پشت‌صحنه‌ی آرام: مانیتورینگ، بکاپ و انتشار بدون دردسر.",
    services: [
      { title: "مانیتورینگ و هشدار", desc: "پایش سایت و سرویس‌ها و اعلان خطا." },
      { title: "بکاپ خودکار", desc: "پشتیبان‌گیری منظم و تست بازیابی." },
      { title: "اتوماسیون انتشار", desc: "دیپلوی خودکار از گیت‌هاب روی دامنه." },
      { title: "اتوماسیون قرارداد و امضا", desc: "ارسال، پیگیری و آرشیو قراردادها." },
      { title: "تحریریه چندپلتفرمی", desc: "انتشار همزمان در چند شبکه و آرشیو محتوا." },
    ],
  },
];