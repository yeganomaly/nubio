import { DEFAULT_CHECKS, type Checks, type Order, type Profile } from "./nubio";

const KEYS = {
  profile: "nubio.profile.v1",
  orders: "nubio.orders.v1",
  checks: "nubio.checks.v1",
};

export type SiteState = {
  profile: Profile | null;
  savedProfile: Profile | null;
  orders: Order[];
  checks: Checks;
  request: { open: boolean; subject: string };
  hydrated: boolean;
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode */
  }
}

const SERVER_STATE: SiteState = {
  profile: null,
  savedProfile: null,
  orders: [],
  checks: DEFAULT_CHECKS,
  request: { open: false, subject: "مشاوره عمومی" },
  hydrated: false,
};

function load(): SiteState {
  const p = read<Profile | null>(KEYS.profile, null);
  const o = read<Order[]>(KEYS.orders, []);
  const c = { ...DEFAULT_CHECKS, ...read<Partial<Checks>>(KEYS.checks, {}) };
  return {
    profile: p,
    savedProfile: p,
    orders: Array.isArray(o) ? o : [],
    checks: c,
    request: { open: false, subject: "مشاوره عمومی" },
    hydrated: true,
  };
}

let state: SiteState = typeof window !== "undefined" ? load() : SERVER_STATE;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function setState(partial: Partial<SiteState>) {
  state = { ...state, ...partial };
  emit();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): SiteState {
  return state;
}

export function getServerSnapshot(): SiteState {
  return SERVER_STATE;
}

export const siteActions = {
  saveProfile(p: Profile) {
    const checks = { ...state.checks, account: true, answers: true };
    write(KEYS.profile, p);
    write(KEYS.checks, checks);
    setState({ profile: p, savedProfile: p, checks });
  },
  login(): Profile | null {
    const p = read<Profile | null>(KEYS.profile, null);
    if (!p) return null;
    setState({ profile: p, savedProfile: p });
    return p;
  },
  logout() {
    setState({ profile: null });
  },
  addOrder(o: Order) {
    const orders = [o, ...state.orders];
    const checks = { ...state.checks, request: true };
    write(KEYS.orders, orders);
    write(KEYS.checks, checks);
    setState({ orders, checks });
  },
  setCheck(key: keyof Checks, value: boolean) {
    const checks = { ...state.checks, [key]: value };
    write(KEYS.checks, checks);
    setState({ checks });
  },
  openRequest(subject: string) {
    setState({ request: { open: true, subject } });
  },
  closeRequest() {
    setState({ request: { ...state.request, open: false } });
  },
  resetAccount() {
    try {
      localStorage.removeItem(KEYS.profile);
      localStorage.removeItem(KEYS.orders);
      localStorage.removeItem(KEYS.checks);
    } catch {
      /* ignore */
    }
    setState({
      profile: null,
      savedProfile: null,
      orders: [],
      checks: DEFAULT_CHECKS,
    });
  },
};
