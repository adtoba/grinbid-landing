"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Bank,
  Buildings,
  Camera,
  CaretDown,
  ChartBar,
  Check,
  CheckCircle,
  CreditCard,
  EnvelopeSimple,
  FileText,
  IdentificationCard,
  Info,
  Lightning,
  LockSimple,
  SealCheck,
  SignOut,
  SquaresFour,
  Stack,
  Truck,
  User,
  Wallet,
  WarningCircle,
  type Icon,
} from "@phosphor-icons/react";
import {
  api,
  ApiError,
  formatDate,
  formatNaira,
  loadTokens,
  publicApi,
  saveTokens,
  uploadKycImage,
  type LoginResponse,
  type Plan,
  type Subscription,
} from "@/lib/grinbidApi";

// Seller plans are sold here (grinbid.com/subscribe) only, never in the
// mobile apps. Look and feel follow the app: Inter, the app's colour tokens
// (see .gb in globals.css), pill buttons and Phosphor icons.

type SellerKind = "individual" | "business";

type View =
  | { kind: "loading" }
  | { kind: "signed_out" }
  | { kind: "no_vendor" }
  | { kind: "ready"; sub: Subscription };

const ID_TYPES = ["NIN", "Driver's License", "Passport"];

const BENEFITS: { icon: Icon; hue: string; title: string; body: string }[] = [
  { icon: Stack, hue: "#E07B39", title: "List up to 70 items", body: "50 on Individual, 70 on Business. Free sellers get 5." },
  { icon: SealCheck, hue: "#4E8BC4", title: "Verified badge", body: "We check your ID, then buyers see the badge on your listings." },
  { icon: Lightning, hue: "#3DAA72", title: "Priority payouts", body: "Your withdrawals are handled first, with payout support." },
  { icon: Truck, hue: "#45AAA0", title: "More delivery options", body: "Faster delivery choices and longer delivery-time extensions." },
  { icon: SquaresFour, hue: "#C45E9E", title: "Post 10 items at once", body: "List a batch in one go instead of one by one." },
  { icon: ChartBar, hue: "#8A63C4", title: "Seller analytics", body: "See views, offers and sales for your listings." },
];

function errorText(err: unknown): string {
  if (err instanceof ApiError) return err.message;
  return "Something went wrong. Please try again.";
}

function planLabel(plan: string) {
  return plan === "standard" ? "Business" : "Individual";
}

function kindForPlan(plan: string): SellerKind {
  return plan === "standard" ? "business" : "individual";
}

/** Whether the seller can pay now (new plan, renewal window, or ended plan). */
function isPayable(sub: Subscription, now: number) {
  const v = sub.vendor;
  const expiresAt = new Date(v.sub_expires_at).getTime();
  const withinRenewWindow = isNaN(expiresAt) || expiresAt - now < 7 * 24 * 3600 * 1000;
  return (
    (v.vendor_status === "pending" || v.vendor_status === "approved") &&
    v.subscription_status !== "paid_pending" &&
    (v.subscription_status !== "active" || withinRenewWindow)
  );
}

// ---------- small UI pieces

function Button({
  children,
  onClick,
  type = "button",
  disabled,
  variant = "primary",
  full,
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "primary" | "soft" | "ghost";
  full?: boolean;
}) {
  const styles = {
    primary:
      "bg-gb-gold text-gb-on-gold shadow-[0_8px_20px_-8px_var(--gb-shadow)] hover:brightness-105 font-bold",
    soft: "bg-gb-glow text-gb-gold hover:brightness-95 font-semibold",
    ghost: "text-gb-dim hover:text-gb-text font-semibold",
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none ${full ? "w-full" : ""} ${styles}`}
    >
      {children}
    </button>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: (id: string) => ReactNode }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-semibold text-gb-text">
        {label}
      </label>
      {children(id)}
      {hint && <p className="text-xs text-gb-dim">{hint}</p>}
    </div>
  );
}

function TextField(props: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <Field label={props.label}>
      {(id) => (
        <input
          id={id}
          className="gb-input"
          type={props.type || "text"}
          value={props.value}
          placeholder={props.placeholder}
          autoComplete={props.autoComplete}
          required={props.required}
          onChange={(e) => props.onChange(e.target.value)}
        />
      )}
    </Field>
  );
}

/** Photo picker tile with a preview, like the app's "Add photo" tile. */
function PhotoField({
  label,
  hint,
  icon: IconCmp,
  file,
  onChange,
}: {
  label: string;
  hint: string;
  icon: Icon;
  file: File | null;
  onChange: (f: File | null) => void;
}) {
  const id = useId();
  const preview = useMemo(() => (file ? URL.createObjectURL(file) : ""), [file]);
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  return (
    <label
      htmlFor={id}
      className={`group flex cursor-pointer items-center gap-3 rounded-2xl border p-2.5 transition sm:gap-3.5 sm:p-3 focus-within:border-gb-gold ${
        file ? "border-transparent bg-gb-surface2" : "border-transparent bg-gb-surface2 hover:border-gb-gold"
      }`}
    >
      <input
        id={id}
        type="file"
        className="sr-only"
        accept="image/jpeg,image/png,image/webp,image/heic"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
      <span className="relative flex size-11 shrink-0 sm:size-14 items-center justify-center overflow-hidden rounded-xl bg-gb-surface text-gb-dim">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="" className="size-full object-cover" />
        ) : (
          <IconCmp size={24} />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-gb-text">{label}</span>
        <span className="block truncate text-xs text-gb-dim">{file ? file.name : hint}</span>
      </span>
      <span className="shrink-0 text-[13px] font-semibold text-gb-gold">{file ? "Change" : "Add"}</span>
    </label>
  );
}

/** Two-option switch, styled like the app's tab chips. */
function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; icon?: Icon }[];
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="grid grid-cols-2 gap-1 rounded-full bg-gb-surface2 p-1">
      {options.map((o) => {
        const active = o.value === value;
        const IconCmp = o.icon;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full text-sm font-semibold transition ${
              active ? "bg-gb-surface text-gb-text shadow-[0_1px_2px_rgba(0,0,0,0.08)]" : "text-gb-dim hover:text-gb-text"
            }`}
          >
            {IconCmp && <IconCmp size={16} weight={active ? "fill" : "regular"} className={active ? "text-gb-gold" : ""} />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Notice({ tone, children }: { tone: "error" | "info" | "success"; children: ReactNode }) {
  const map = {
    error: { cls: "text-gb-coral", bg: "color-mix(in srgb, var(--gb-coral) 10%, transparent)", icon: WarningCircle },
    info: { cls: "text-gb-gold", bg: "var(--gb-glow)", icon: Info },
    success: { cls: "text-gb-green", bg: "color-mix(in srgb, var(--gb-green) 12%, transparent)", icon: CheckCircle },
  }[tone];
  const IconCmp = map.icon;
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className="gb-enter flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm leading-relaxed text-gb-text"
      style={{ background: map.bg }}
    >
      <IconCmp size={18} weight="fill" className={`mt-0.5 shrink-0 ${map.cls}`} />
      <div>{children}</div>
    </div>
  );
}

function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`gb-pulse rounded-xl bg-gb-surface2 ${className}`} />;
}

function Toggle({ checked, onChange, disabled, label }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full p-0 transition disabled:opacity-50 ${checked ? "bg-gb-gold" : "bg-gb-surface3"}`}
    >
      <span
        className={`absolute left-0 top-0.5 size-6 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-[22px]" : "translate-x-0.5"}`}
      />
    </button>
  );
}

// ---------- progress

const STEPS = ["Sign in", "Verify ID", "Pay"];

function Progress({ step }: { step: number }) {
  return (
    <ol className="flex items-center gap-1.5 sm:gap-2" aria-label="Progress">
      {STEPS.map((label, i) => {
        const done = i < step;
        const current = i === step;
        return (
          <li key={label} className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2" aria-current={current ? "step" : undefined}>
            <span
              className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold sm:size-6 sm:text-xs ${
                done ? "bg-gb-gold text-gb-on-gold" : current ? "bg-gb-glow text-gb-gold ring-1 ring-gb-gold" : "bg-gb-surface2 text-gb-dim"
              }`}
            >
              {done ? <Check size={13} weight="bold" /> : i + 1}
            </span>
            <span className={`truncate text-xs font-semibold sm:text-[13px] ${current || done ? "text-gb-text" : "text-gb-dim"}`}>{label}</span>
            {i < STEPS.length - 1 && <span className={`h-px flex-1 ${done ? "bg-gb-gold" : "bg-gb-border"}`} />}
          </li>
        );
      })}
    </ol>
  );
}

// ---------- main

export function SubscribeClient() {
  const [view, setView] = useState<View>({ kind: "loading" });
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [kind, setKind] = useState<SellerKind>("individual");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [now] = useState(() => Date.now());

  const loadSubscription = useCallback(async () => {
    try {
      const sub = await api<Subscription>("GET", "/vendor/subscription");
      setView({ kind: "ready", sub });
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        setView({ kind: "no_vendor" });
      } else if (err instanceof ApiError && err.status === 401) {
        saveTokens(null);
        setView({ kind: "signed_out" });
      } else {
        setError(errorText(err));
        setView({ kind: "signed_out" });
      }
    }
  }, []);

  // First load: sign-in link token, Monnify return, or existing session.
  useEffect(() => {
    publicApi<Plan[]>("GET", "/vendor/plans").then(setPlans).catch(() => setPlans([]));

    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const paymentReference = params.get("paymentReference") || params.get("payment_reference");
    // Clean the URL so tokens/references aren't left in history.
    if (token || paymentReference) window.history.replaceState(null, "", window.location.pathname);

    (async () => {
      if (token) {
        try {
          const res = await publicApi<LoginResponse>("POST", "/auth/web-link/exchange", { token });
          saveTokens({ access_token: res.access_token, refresh_token: res.refresh_token });
        } catch (err) {
          setError(errorText(err) + " Sign in below or ask for a new link.");
        }
      }
      if (!loadTokens()) {
        setView({ kind: "signed_out" });
        return;
      }
      if (paymentReference) {
        try {
          await api("POST", "/vendor/subscription/verify", { payment_reference: paymentReference });
          setNotice("Payment received. Thank you!");
        } catch (err) {
          setNotice(
            "We're still confirming your payment. Refresh this page in a minute.",
          );
          console.warn(err);
        }
      }
      await loadSubscription();
    })();
  }, [loadSubscription]);

  const signOut = () => {
    saveTokens(null);
    setNotice("");
    setError("");
    setView({ kind: "signed_out" });
  };

  // The seller's own plan once they've applied; otherwise their choice.
  const sub = view.kind === "ready" ? view.sub : null;
  const lockedKind = sub && sub.vendor.vendor_status !== "rejected" ? kindForPlan(sub.plan) : null;
  const selectedKind = lockedKind ?? kind;

  const step =
    view.kind === "signed_out"
      ? 0
      : view.kind === "no_vendor" || sub?.vendor.vendor_status === "rejected"
        ? 1
        : sub && isPayable(sub, now)
          ? 2
          : null;

  return (
    <>
      <header className="sticky top-0 z-20 bg-gb-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-4 sm:h-16 sm:px-6">
          <Link href="/" aria-label="Grinbid home" className="flex items-center gap-2.5">
            <Image src="/app-icon.png" alt="" width={28} height={28} className="rounded-[8px] sm:size-8" priority />
            <span className="text-[17px] font-bold tracking-tight">Grinbid</span>
            <span className="ml-1 hidden rounded-full bg-gb-surface2 px-2.5 py-1 text-xs font-semibold text-gb-dim sm:inline">
              Seller plans
            </span>
          </Link>
          {view.kind !== "signed_out" && view.kind !== "loading" && (
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-gb-dim transition hover:bg-gb-surface2 hover:text-gb-text"
            >
              <SignOut size={16} />
              Sign out
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-[1120px] flex-1 grid-cols-[minmax(0,1fr)] gap-5 px-4 pb-10 pt-5 sm:gap-8 sm:px-6 sm:pb-16 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-x-14 lg:pt-14">
        {/* Intro + plans */}
        <section className="lg:col-start-1 lg:row-start-1">
          <h1 className="text-[24px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[44px] sm:leading-[1.08]">
            Sell more on <span className="text-gb-gold">Grinbid</span>
          </h1>
          <p className="mt-1.5 text-sm text-gb-dim sm:hidden">List up to 70 items and get the Verified badge.</p>
          <p className="mt-3 hidden max-w-[46ch] text-base leading-relaxed text-gb-dim sm:block">
            Free sellers can keep 5 items listed. A seller plan lifts that limit and gets you the Verified badge.
          </p>
          <PlanPicker
            plans={plans}
            selected={selectedKind}
            locked={lockedKind !== null}
            onSelect={setKind}
          />
        </section>

        {/* Action panel */}
        <section className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="gb-card sm:rounded-[24px] sm:p-7 lg:sticky lg:top-24">
            {step !== null && (
              <div className="mb-4 sm:mb-6">
                <Progress step={step} />
              </div>
            )}
            <div className="space-y-4">
              {error && <Notice tone="error">{error}</Notice>}
              {notice && <Notice tone="success">{notice}</Notice>}

              {view.kind === "loading" && (
                <div className="space-y-3" aria-busy="true" aria-label="Loading">
                  <Skeleton className="h-7 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="mt-4 h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="mt-2 h-12 w-full rounded-full" />
                </div>
              )}
              {view.kind === "signed_out" && (
                <SignIn
                  onSignedIn={async () => {
                    setError("");
                    setView({ kind: "loading" });
                    await loadSubscription();
                  }}
                />
              )}
              {view.kind === "no_vendor" && (
                <ApplyForm
                  kind={kind}
                  setKind={setKind}
                  onDone={async () => {
                    setNotice("Application submitted. You can pay for your plan now.");
                    await loadSubscription();
                  }}
                />
              )}
              {view.kind === "ready" && (
                <PlanManager
                  sub={view.sub}
                  now={now}
                  kind={kind}
                  setKind={setKind}
                  reload={loadSubscription}
                  setNotice={setNotice}
                />
              )}
            </div>
          </div>
        </section>

        {/* Benefits + terms */}
        <section className="lg:col-start-1 lg:row-start-2">
          <h2 className="text-base font-bold tracking-tight sm:text-lg">What you get</h2>
          <ul className="-mx-4 mt-3 flex snap-x scroll-px-4 gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:hidden [&::-webkit-scrollbar]:hidden">
            {BENEFITS.map(({ icon: IconCmp, hue, title }) => (
              <li
                key={title}
                className="flex shrink-0 snap-start items-center gap-2.5 rounded-full bg-gb-surface2 py-2 pl-2 pr-4 text-[13px] font-semibold"
              >
                <span
                  className="flex size-7 items-center justify-center rounded-full"
                  style={{ background: `color-mix(in srgb, ${hue} 15%, transparent)`, color: hue }}
                >
                  <IconCmp size={15} weight="duotone" />
                </span>
                {title}
              </li>
            ))}
          </ul>
          <ul className="mt-4 hidden gap-x-6 gap-y-5 sm:grid sm:grid-cols-2">
            {BENEFITS.map(({ icon: IconCmp, hue, title, body }) => (
              <li key={title} className="flex gap-3.5">
                <span
                  className="flex size-11 shrink-0 items-center justify-center rounded-2xl"
                  style={{ background: `color-mix(in srgb, ${hue} 15%, transparent)`, color: hue }}
                >
                  <IconCmp size={22} weight="duotone" />
                </span>
                <span>
                  <span className="block text-[15px] font-semibold">{title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-gb-dim">{body}</span>
                </span>
              </li>
            ))}
          </ul>
          <Terms />
        </section>
      </main>

      <footer className="border-t border-gb-border">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-4 text-xs text-gb-dim sm:py-6 sm:text-[13px] sm:px-6">
          <span className="inline-flex items-center gap-1.5">
            <LockSimple size={14} /> Payments are processed securely by Monnify.
          </span>
          <span>
            Questions?{" "}
            <a className="font-semibold text-gb-text underline-offset-2 hover:underline" href="mailto:contact@grinbid.com">
              contact@grinbid.com
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}

function PlanPicker({
  plans,
  selected,
  locked,
  onSelect,
}: {
  plans: Plan[] | null;
  selected: SellerKind;
  locked: boolean;
  onSelect: (k: SellerKind) => void;
}) {
  const options: { kind: SellerKind; plan: "individual" | "standard"; name: string; who: string; limit: string; icon: Icon }[] = [
    { kind: "individual", plan: "individual", name: "Individual", who: "For people selling on their own. ID required.", limit: "50 items listed", icon: User },
    { kind: "business", plan: "standard", name: "Business", who: "For registered businesses. CAC required.", limit: "70 items listed", icon: Buildings },
  ];
  return (
    <div role="radiogroup" aria-label="Choose a plan" className={`mt-4 grid-cols-2 gap-2 sm:mt-7 sm:grid sm:gap-3 ${locked ? "hidden" : "grid"}`}>
      {options.map((o) => {
        const price = plans?.find((p) => p.plan === o.plan)?.price;
        const active = selected === o.kind;
        const IconCmp = o.icon;
        return (
          <button
            key={o.kind}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={locked && !active}
            onClick={() => !locked && onSelect(o.kind)}
            className={`relative flex flex-col items-stretch justify-start rounded-2xl border-2 p-3 text-left transition sm:rounded-[20px] sm:p-5 ${
              active ? "border-gb-gold bg-gb-surface2" : "border-transparent bg-gb-surface2 hover:border-gb-border"
            } ${locked ? "cursor-default" : "active:scale-[0.99]"} disabled:opacity-55`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold sm:gap-2 sm:text-[15px]">
                <IconCmp size={16} weight={active ? "fill" : "regular"} className={active ? "text-gb-gold" : "text-gb-dim"} />
                {o.name}
              </span>
              <span
                className={`flex size-4 items-center justify-center rounded-full border-2 sm:size-5 ${
                  active ? "border-gb-gold bg-gb-gold text-gb-on-gold" : "border-gb-border"
                }`}
                aria-hidden
              >
                {active && <Check size={11} weight="bold" />}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-1 sm:mt-4">
              {plans === null ? (
                <Skeleton className="h-6 w-20 sm:h-8 sm:w-28" />
              ) : (
                <>
                  <span className="text-xl font-extrabold tracking-tight tabular-nums sm:text-[28px]">
                    {price !== undefined ? formatNaira(price) : "N/A"}
                  </span>
                  <span className="text-xs font-medium text-gb-dim sm:text-sm">/ month</span>
                </>
              )}
            </div>
            <p className="mt-0.5 text-xs font-semibold text-gb-gold sm:mt-1 sm:text-[13px]">{o.limit}</p>
            <p className="mt-2 hidden text-[13px] leading-snug text-gb-dim sm:block">{o.who}</p>
            {locked && active && (
              <span className="mt-2 self-start rounded-full bg-gb-glow px-2 py-0.5 text-[11px] font-semibold text-gb-gold sm:mt-3 sm:px-2.5 sm:py-1 sm:text-xs">Your plan</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function PanelTitle({ title, body }: { title: string; body?: ReactNode }) {
  return (
    <div>
      <h2 className="text-lg font-extrabold tracking-tight sm:text-[22px]">{title}</h2>
      {body && <p className="mt-1 hidden text-sm leading-relaxed text-gb-dim sm:block">{body}</p>}
    </div>
  );
}

function SignIn({ onSignedIn }: { onSignedIn: () => Promise<void> }) {
  const [mode, setMode] = useState<"password" | "link">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    setMessage("");
    try {
      if (mode === "password") {
        const res = await publicApi<LoginResponse>("POST", "/auth/login", { email: email.trim(), password });
        saveTokens({ access_token: res.access_token, refresh_token: res.refresh_token });
        await onSignedIn();
      } else {
        await publicApi("POST", "/auth/web-link", { email: email.trim() });
        setMessage("If that email has a Grinbid account, we've sent it a sign-in link. It works once and expires in 3 days.");
      }
    } catch (error) {
      setErr(error instanceof ApiError && error.status === 401 ? "Wrong email or password." : errorText(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="gb-enter space-y-4 sm:space-y-5">
      <PanelTitle title="Sign in to continue" body="Use the email and password from your Grinbid app." />
      <Segmented
        label="Sign-in method"
        value={mode}
        onChange={(m) => {
          setMode(m);
          setErr("");
          setMessage("");
        }}
        options={[
          { value: "password", label: "Password", icon: LockSimple },
          { value: "link", label: "Email link", icon: EnvelopeSimple },
        ]}
      />
      <form onSubmit={submit} className="space-y-3 sm:space-y-4">
        <TextField label="Email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={setEmail} required />
        {mode === "password" ? (
          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={setPassword}
            required
          />
        ) : (
          <p className="text-[13px] leading-relaxed text-gb-dim">We&apos;ll email you a one-time link that signs you straight in.</p>
        )}
        {err && <Notice tone="error">{err}</Notice>}
        {message && <Notice tone="success">{message}</Notice>}
        <Button type="submit" full disabled={busy}>
          {busy ? "Please wait…" : mode === "password" ? "Sign in" : "Send me a link"}
          {!busy && <ArrowRight size={18} weight="bold" />}
        </Button>
      </form>
    </div>
  );
}

function ApplyForm({
  kind,
  setKind,
  onDone,
  resubmit = false,
}: {
  kind: SellerKind;
  setKind: (k: SellerKind) => void;
  onDone: () => Promise<void>;
  resubmit?: boolean;
}) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [idType, setIdType] = useState(ID_TYPES[0]);
  const [idImage, setIdImage] = useState<File | null>(null);
  const [selfie, setSelfie] = useState<File | null>(null);
  const [cac, setCac] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!idImage) return setErr("Add a photo of your government ID.");
    if (kind === "individual" && !selfie) return setErr("Add a selfie.");
    if (kind === "business" && !cac) return setErr("Add your CAC certificate.");

    setBusy(true);
    try {
      const vendorIdImage = await uploadKycImage(idImage);
      const vendorSelfieImage = kind === "individual" && selfie ? await uploadKycImage(selfie) : "";
      const cacImage = kind === "business" && cac ? await uploadKycImage(cac) : "";
      await api("POST", "/vendor/", {
        vendor_type: kind,
        vendor_id_type: idType,
        vendor_id_image: vendorIdImage,
        vendor_selfie_image: vendorSelfieImage,
        full_name: kind === "individual" ? fullName.trim() : "",
        phone: kind === "individual" ? phone.trim() : "",
        business_name: kind === "business" ? businessName.trim() : "",
        business_email: kind === "business" ? businessEmail.trim() : "",
        business_address: kind === "business" ? businessAddress.trim() : "",
        cac_image: cacImage,
      });
      await onDone();
    } catch (error) {
      setErr(errorText(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="gb-enter space-y-4 sm:space-y-5">
      <PanelTitle
        title={resubmit ? "Update your details" : "Verify your identity"}
        body="We check every seller on a plan. Your documents are only used for verification."
      />
      <Segmented
        label="Seller type"
        value={kind}
        onChange={setKind}
        options={[
          { value: "individual", label: "Individual", icon: User },
          { value: "business", label: "Business", icon: Buildings },
        ]}
      />
      <form onSubmit={submit} className="space-y-3 sm:space-y-4">
        {kind === "individual" ? (
          <>
            <TextField label="Full name" value={fullName} onChange={setFullName} autoComplete="name" placeholder="As it appears on your ID" required />
            <TextField label="Phone number" type="tel" value={phone} onChange={setPhone} autoComplete="tel" placeholder="0803 000 0000" required />
          </>
        ) : (
          <>
            <TextField label="Business name" value={businessName} onChange={setBusinessName} autoComplete="organization" required />
            <TextField label="Business email" type="email" value={businessEmail} onChange={setBusinessEmail} required />
            <TextField label="Business address" value={businessAddress} onChange={setBusinessAddress} autoComplete="street-address" required />
          </>
        )}

        <Field label={kind === "business" ? "Business owner's ID" : "ID type"}>
          {(id) => (
            <select id={id} className="gb-input appearance-none bg-[length:16px] bg-[right_14px_center] bg-no-repeat pr-10" value={idType} onChange={(e) => setIdType(e.target.value)}
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256' fill='%2398A69C'%3E%3Cpath d='M213.66 101.66l-80 80a8 8 0 0 1-11.32 0l-80-80a8 8 0 0 1 11.32-11.32L128 164.69l74.34-74.35a8 8 0 0 1 11.32 11.32Z'/%3E%3C/svg%3E\")" }}
            >
              {ID_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          )}
        </Field>

        <div className="space-y-2.5">
          <PhotoField label="Photo of your ID" hint="Clear photo, all corners visible" icon={IdentificationCard} file={idImage} onChange={setIdImage} />
          {kind === "individual" && (
            <PhotoField label="Selfie" hint="Your face, well lit, no sunglasses" icon={Camera} file={selfie} onChange={setSelfie} />
          )}
          {kind === "business" && (
            <PhotoField label="CAC certificate" hint="Photo or scan of the certificate" icon={FileText} file={cac} onChange={setCac} />
          )}
        </div>

        {err && <Notice tone="error">{err}</Notice>}
        <Button type="submit" full disabled={busy}>
          {busy ? "Submitting…" : resubmit ? "Submit again" : "Continue"}
          {!busy && <ArrowRight size={18} weight="bold" />}
        </Button>
      </form>
    </div>
  );
}

function PlanManager({
  sub,
  now,
  kind,
  setKind,
  reload,
  setNotice,
}: {
  sub: Subscription;
  now: number;
  kind: SellerKind;
  setKind: (k: SellerKind) => void;
  reload: () => Promise<void>;
  setNotice: (s: string) => void;
}) {
  const v = sub.vendor;
  const expiry = formatDate(v.sub_expires_at);

  if (v.vendor_status === "rejected") {
    return (
      <div className="space-y-4">
        <Notice tone="info">
          Your last application wasn&apos;t approved. Check your details and submit again. Any plan payment was refunded to your
          Grinbid wallet.
        </Notice>
        <ApplyForm
          resubmit
          kind={kind}
          setKind={setKind}
          onDone={async () => {
            setNotice("Application resubmitted.");
            await reload();
          }}
        />
      </div>
    );
  }

  const status = v.subscription_status;
  const canPay = isPayable(sub, now);
  const summary =
    status === "active" && expiry
      ? v.auto_renew
        ? `Renews on ${expiry}.`
        : `Ends on ${expiry}. Auto-renew is off.`
      : status === "past_due"
        ? `Your plan ended on ${expiry}. Renew within ${sub.grace_days} days to keep your Verified badge.`
        : status === "expired"
          ? "Your plan has ended. Renew any time to turn your seller tools back on."
          : status === "paid_pending"
            ? "Payment received. Your plan and Verified badge start as soon as your application is approved. If it isn't approved, we'll refund you to your Grinbid wallet."
            : status === "inactive" && v.vendor_status === "pending"
              ? "Application submitted. Pay now and your plan starts as soon as it's approved. If it isn't approved, we'll refund you to your Grinbid wallet."
              : status === "inactive" && v.vendor_status === "approved"
                ? "You're approved. Pay to turn on your seller plan."
                : "";

  return (
    <div className="gb-enter space-y-4 sm:space-y-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[13px] font-semibold text-gb-dim">Your plan</p>
            <p className="mt-0.5 text-lg font-extrabold tracking-tight sm:text-[22px]">{planLabel(sub.plan)}</p>
          </div>
          <StatusPill status={status} vendorStatus={v.vendor_status} />
        </div>
        {summary && <p className="mt-1.5 text-[13px] leading-relaxed text-gb-dim sm:mt-2 sm:text-sm">{summary}</p>}
      </div>

      {canPay && <PayCard sub={sub} reload={reload} setNotice={setNotice} />}

      {v.vendor_status === "approved" && (status === "active" || status === "past_due") && (
        <RenewalSettings sub={sub} reload={reload} />
      )}
    </div>
  );
}

function StatusPill({ status, vendorStatus }: { status: string; vendorStatus: string }) {
  const label =
    status === "active"
      ? "Active"
      : status === "past_due"
        ? "Payment due"
        : status === "expired"
          ? "Ended"
          : status === "paid_pending"
            ? "Under review"
            : vendorStatus === "pending"
              ? "Not paid"
              : "Not active";
  const good = status === "active";
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${good ? "text-gb-green" : "text-gb-gold"}`}
      style={{ background: good ? "color-mix(in srgb, var(--gb-green) 14%, transparent)" : "var(--gb-glow)" }}
    >
      {good ? <SealCheck size={14} weight="fill" /> : <Info size={14} weight="fill" />}
      {label}
    </span>
  );
}

function MethodOption({
  checked,
  onSelect,
  disabled,
  icon: IconCmp,
  title,
  detail,
}: {
  checked: boolean;
  onSelect: () => void;
  disabled?: boolean;
  icon: Icon;
  title: string;
  detail: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      disabled={disabled}
      onClick={onSelect}
      className={`flex w-full items-center gap-3 rounded-2xl border-2 p-2.5 text-left sm:p-3.5 transition disabled:cursor-not-allowed disabled:opacity-50 ${
        checked ? "border-gb-gold bg-gb-surface2" : "border-transparent bg-gb-surface2 hover:border-gb-border"
      }`}
    >
      <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl sm:size-10 ${checked ? "bg-gb-glow text-gb-gold" : "bg-gb-surface text-gb-dim"}`}>
        <IconCmp size={20} weight={checked ? "fill" : "regular"} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-xs text-gb-dim">{detail}</span>
      </span>
      <span
        aria-hidden
        className={`size-5 shrink-0 rounded-full border-2 ${checked ? "border-[6px] border-gb-gold" : "border-gb-border"}`}
      />
    </button>
  );
}

function PayCard({
  sub,
  reload,
  setNotice,
}: {
  sub: Subscription;
  reload: () => Promise<void>;
  setNotice: (s: string) => void;
}) {
  const walletOk = sub.wallet_balance >= sub.price;
  const [method, setMethod] = useState<"monnify" | "wallet">(walletOk ? "wallet" : "monnify");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const price = formatNaira(sub.price);

  const pay = async () => {
    setErr("");
    setBusy(true);
    try {
      if (method === "monnify") {
        const session = await api<{ monnifyResponse?: { checkoutUrl?: string } }>("POST", "/vendor/subscription/pay", {
          method: "monnify",
          redirect_url: `${window.location.origin}/subscribe`,
        });
        const url = session?.monnifyResponse?.checkoutUrl;
        if (!url) throw new ApiError("Couldn't start the payment. Please try again.", 0, null);
        window.location.assign(url);
        return;
      }
      await api("POST", "/vendor/subscription/pay", { method: "wallet" });
      setNotice(`Paid ${price} from your Grinbid wallet.`);
      await reload();
    } catch (error) {
      setErr(errorText(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between rounded-2xl bg-gb-surface2 px-3.5 py-3 sm:px-4 sm:py-3.5">
        <span className="text-sm font-semibold text-gb-dim">Due today</span>
        <span className="text-xl font-extrabold tabular-nums">
          {price}
          <span className="ml-1 text-xs font-medium text-gb-dim sm:text-sm">/ month</span>
        </span>
      </div>

      <div role="radiogroup" aria-label="Payment method" className="space-y-2.5">
        <MethodOption
          checked={method === "monnify"}
          onSelect={() => setMethod("monnify")}
          icon={CreditCard}
          title="Debit or credit card"
          detail="Saved for automatic renewal. Secure checkout by Monnify."
        />
        <MethodOption
          checked={method === "wallet"}
          onSelect={() => setMethod("wallet")}
          disabled={!walletOk}
          icon={Wallet}
          title="Grinbid wallet"
          detail={walletOk ? `Balance ${formatNaira(sub.wallet_balance)}` : `Balance ${formatNaira(sub.wallet_balance)}, not enough`}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-gb-dim sm:text-[13px]">
        <input type="checkbox" className="peer sr-only" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        <span
          aria-hidden
          className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition peer-focus-visible:shadow-[0_0_0_4px_var(--gb-glow)] ${
            agree ? "border-gb-gold bg-gb-gold text-gb-on-gold" : "border-gb-border bg-gb-surface"
          }`}
        >
          {agree && <Check size={12} weight="bold" />}
        </span>
        <span>
          I&apos;m paying {price} a month, renewing automatically from my wallet or saved card until I turn auto-renew off. I agree to the{" "}
          <a
            href="#terms"
            onClick={() => {
              const el = document.getElementById("terms");
              if (el instanceof HTMLDetailsElement) el.open = true;
            }}
            className="font-semibold text-gb-text underline underline-offset-2"
          >
            seller plan terms
          </a>
          .
        </span>
      </label>

      {err && <Notice tone="error">{err}</Notice>}
      <Button full disabled={!agree || busy} onClick={pay}>
        {busy ? (method === "monnify" ? "Opening checkout…" : "Paying…") : `Pay ${price}`}
      </Button>
    </div>
  );
}

function RenewalSettings({ sub, reload }: { sub: Subscription; reload: () => Promise<void> }) {
  const v = sub.vendor;
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const cardLabel = v.has_saved_card ? `${v.card_type || "Card"} ending ${v.card_last4}` : "";

  const run = async (call: () => Promise<unknown>) => {
    setBusy(true);
    setErr("");
    try {
      await call();
      await reload();
    } catch (error) {
      setErr(errorText(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3 border-t border-gb-border pt-4 sm:space-y-4 sm:pt-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[15px] font-bold">Auto-renew</p>
          <p className="text-[13px] text-gb-dim">Renew every month. We try your chosen method first.</p>
        </div>
        <Toggle
          label="Auto-renew"
          checked={v.auto_renew}
          disabled={busy}
          onChange={(on) => run(() => api("PATCH", "/vendor/subscription", { auto_renew: on }))}
        />
      </div>

      {v.auto_renew && (
        <div role="radiogroup" aria-label="Renew with" className="space-y-2.5">
          <MethodOption
            checked={v.renewal_method === "wallet"}
            onSelect={() => run(() => api("PATCH", "/vendor/subscription", { renewal_method: "wallet" }))}
            disabled={busy}
            icon={Wallet}
            title="Grinbid wallet"
            detail={`Balance ${formatNaira(sub.wallet_balance)}`}
          />
          <MethodOption
            checked={v.renewal_method === "card"}
            onSelect={() => run(() => api("PATCH", "/vendor/subscription", { renewal_method: "card" }))}
            disabled={busy || !v.has_saved_card}
            icon={v.has_saved_card ? CreditCard : Bank}
            title={v.has_saved_card ? cardLabel : "Saved card"}
            detail={v.has_saved_card ? "Charged on your renewal date" : "Pay once by card to save it"}
          />
        </div>
      )}

      {v.has_saved_card && (
        <Button variant="ghost" disabled={busy} onClick={() => run(() => api("DELETE", "/vendor/subscription/card"))}>
          Remove saved card
        </Button>
      )}
      {err && <Notice tone="error">{err}</Notice>}
    </div>
  );
}

function Terms() {
  return (
    <details
      id="terms"
      className="group mt-6 scroll-mt-20 rounded-2xl bg-gb-surface2 text-[13px] leading-relaxed text-gb-dim sm:mt-12 sm:rounded-[20px]"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3.5 text-sm font-bold text-gb-text sm:px-6 sm:py-4 [&::-webkit-details-marker]:hidden">
        Seller plan terms
        <CaretDown size={16} className="text-gb-dim transition group-open:rotate-180" />
      </summary>
      <div className="space-y-2 px-4 pb-4 sm:px-6 sm:pb-6">
        <p>
          Plans are billed monthly in Naira and renew automatically until you turn off auto-renew on this page. Turning it
          off keeps your plan until the end of the month you&apos;ve paid for. We&apos;ll email you before each renewal.
        </p>
        <p>
          If you pay before your application is reviewed and it isn&apos;t approved, we refund the full amount to your
          Grinbid wallet. Payments for a month that has started aren&apos;t refunded, except where the law requires.
        </p>
        <p>
          If a renewal fails, your seller tools stay on for a short grace period while we retry. After that your plan ends
          and your Verified badge is removed until you renew.
        </p>
      </div>
    </details>
  );
}
