"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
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

const BENEFITS = [
  "More active listings: up to 50 (Individual) or 70 (Business), instead of 5",
  "Post up to 10 items at once",
  "ID verification and a Verified badge on your listings and profile",
  "Priority payouts and payout support",
  "Longer delivery-time extensions for your buyers' orders",
  "More delivery options and seller analytics",
];

const ID_TYPES = ["NIN", "Driver's License", "Passport"];

type View =
  | { kind: "loading" }
  | { kind: "signed_out" }
  | { kind: "no_vendor" }
  | { kind: "ready"; sub: Subscription };

function errorText(err: unknown): string {
  if (err instanceof ApiError) return err.message;
  return "Something went wrong. Please try again.";
}

function planLabel(plan: string) {
  return plan === "standard" ? "Business" : "Individual";
}

// ---------- small UI pieces

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-border bg-white p-5 sm:p-6 ${className}`}>{children}</section>;
}

function Button({
  children,
  onClick,
  type = "button",
  disabled,
  variant = "primary",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const styles = {
    primary: "bg-secondary text-white hover:bg-secondary-hover",
    secondary: "border border-border bg-white text-primary hover:bg-surface",
    ghost: "text-muted hover:text-primary underline underline-offset-2",
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${styles}`}
    >
      {children}
    </button>
  );
}

function TextField(props: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium text-primary">{props.label}</span>
      <input
        className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-base outline-none focus:border-secondary"
        type={props.type || "text"}
        value={props.value}
        autoComplete={props.autoComplete}
        required={props.required}
        onChange={(e) => props.onChange(e.target.value)}
      />
    </label>
  );
}

function FileField({ label, file, onChange }: { label: string; file: File | null; onChange: (f: File | null) => void }) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium text-primary">{label}</span>
      <input
        className="block w-full text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-surface file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
      {file && <span className="mt-1 block text-xs text-muted">{file.name}</span>}
    </label>
  );
}

function Notice({ tone, children }: { tone: "error" | "info" | "success"; children: ReactNode }) {
  const styles = {
    error: "border-red-200 bg-red-50 text-red-800",
    info: "border-amber-200 bg-amber-50 text-amber-900",
    success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  }[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`rounded-xl border px-4 py-3 text-sm ${styles}`}>
      {children}
    </div>
  );
}

// ---------- main

export function SubscribeClient() {
  const [view, setView] = useState<View>({ kind: "loading" });
  const [plans, setPlans] = useState<Plan[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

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
            "We're still confirming your payment. This can take a few minutes for bank transfers. Refresh this page shortly.",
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
    setView({ kind: "signed_out" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary sm:text-3xl">Sell more on Grinbid</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Free sellers can keep 5 items listed. A seller plan lets you list more and adds tools for selling seriously.
        </p>
      </div>

      <PlansOverview plans={plans} />

      {error && <Notice tone="error">{error}</Notice>}
      {notice && <Notice tone="success">{notice}</Notice>}

      {view.kind === "loading" && <Card><p className="text-sm text-muted">Loading…</p></Card>}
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
          onDone={async () => {
            setNotice("Application submitted. You can pay for your plan now.");
            await loadSubscription();
          }}
        />
      )}
      {view.kind === "ready" && (
        <PlanManager sub={view.sub} reload={loadSubscription} setNotice={setNotice} />
      )}

      {view.kind !== "signed_out" && view.kind !== "loading" && (
        <div className="text-center">
          <Button variant="ghost" onClick={signOut}>
            Sign out
          </Button>
        </div>
      )}

      <Terms />
    </div>
  );
}

function PlansOverview({ plans }: { plans: Plan[] }) {
  const individual = plans.find((p) => p.plan === "individual");
  const business = plans.find((p) => p.plan === "standard");
  return (
    <Card>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { name: "Individual", plan: individual, who: "For individual sellers (ID required)" },
          { name: "Business", plan: business, who: "For registered businesses (CAC required)" },
        ].map((p) => (
          <div key={p.name} className="rounded-xl bg-surface p-4">
            <p className="text-sm font-medium text-muted">{p.name}</p>
            <p className="mt-1 text-2xl font-bold text-primary">
              {p.plan ? formatNaira(p.plan.price) : "—"}
              <span className="text-sm font-normal text-muted"> / month</span>
            </p>
            <p className="mt-1 text-xs text-muted">{p.who}</p>
          </div>
        ))}
      </div>
      <ul className="mt-5 space-y-2 text-sm text-primary">
        {BENEFITS.map((b) => (
          <li key={b} className="flex gap-2">
            <span aria-hidden className="text-secondary">✓</span>
            {b}
          </li>
        ))}
      </ul>
    </Card>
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
    <Card>
      <h2 className="text-lg font-bold text-primary">Sign in with your Grinbid account</h2>
      <p className="mt-1 text-sm text-muted">Use the same email you use in the Grinbid app.</p>
      <form onSubmit={submit} className="mt-5 space-y-4">
        <TextField label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} required />
        {mode === "password" && (
          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={setPassword}
            required
          />
        )}
        {err && <Notice tone="error">{err}</Notice>}
        {message && <Notice tone="success">{message}</Notice>}
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" disabled={busy}>
            {busy ? "Please wait…" : mode === "password" ? "Sign in" : "Email me a sign-in link"}
          </Button>
          <Button variant="ghost" onClick={() => setMode(mode === "password" ? "link" : "password")}>
            {mode === "password" ? "Email me a sign-in link instead" : "Use my password instead"}
          </Button>
        </div>
      </form>
    </Card>
  );
}

function ApplyForm({ onDone, resubmit = false }: { onDone: () => Promise<void>; resubmit?: boolean }) {
  const [type, setType] = useState<"individual" | "business">("individual");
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
    if (!idImage) return setErr("Upload a photo of your government ID.");
    if (type === "individual" && !selfie) return setErr("Upload a selfie.");
    if (type === "business" && !cac) return setErr("Upload your CAC certificate.");

    setBusy(true);
    try {
      const vendorIdImage = await uploadKycImage(idImage);
      const vendorSelfieImage = type === "individual" && selfie ? await uploadKycImage(selfie) : "";
      const cacImage = type === "business" && cac ? await uploadKycImage(cac) : "";
      await api("POST", "/vendor/", {
        vendor_type: type,
        vendor_id_type: idType,
        vendor_id_image: vendorIdImage,
        vendor_selfie_image: vendorSelfieImage,
        full_name: type === "individual" ? fullName.trim() : "",
        phone: type === "individual" ? phone.trim() : "",
        business_name: type === "business" ? businessName.trim() : "",
        business_email: type === "business" ? businessEmail.trim() : "",
        business_address: type === "business" ? businessAddress.trim() : "",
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
    <Card>
      <h2 className="text-lg font-bold text-primary">{resubmit ? "Update your application" : "Step 1: Verify your identity"}</h2>
      <p className="mt-1 text-sm text-muted">
        We check every seller on a plan. Your documents are only used for verification.
      </p>
      <form onSubmit={submit} className="mt-5 space-y-4">
        <fieldset className="grid grid-cols-2 gap-3">
          {(["individual", "business"] as const).map((t) => (
            <label
              key={t}
              className={`cursor-pointer rounded-xl border p-3 text-sm ${type === t ? "border-secondary bg-amber-50" : "border-border"}`}
            >
              <input type="radio" className="sr-only" checked={type === t} onChange={() => setType(t)} />
              <span className="font-medium text-primary">{t === "individual" ? "Individual" : "Business"}</span>
            </label>
          ))}
        </fieldset>

        {type === "individual" ? (
          <>
            <TextField label="Full name" value={fullName} onChange={setFullName} autoComplete="name" required />
            <TextField label="Phone number" type="tel" value={phone} onChange={setPhone} autoComplete="tel" required />
          </>
        ) : (
          <>
            <TextField label="Business name" value={businessName} onChange={setBusinessName} required />
            <TextField label="Business email" type="email" value={businessEmail} onChange={setBusinessEmail} required />
            <TextField label="Business address" value={businessAddress} onChange={setBusinessAddress} required />
          </>
        )}

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-primary">
            {type === "business" ? "Business owner's ID type" : "ID type"}
          </span>
          <select
            className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-base"
            value={idType}
            onChange={(e) => setIdType(e.target.value)}
          >
            {ID_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <FileField label="Photo of the ID" file={idImage} onChange={setIdImage} />
        {type === "individual" && <FileField label="Selfie" file={selfie} onChange={setSelfie} />}
        {type === "business" && <FileField label="CAC certificate" file={cac} onChange={setCac} />}

        {err && <Notice tone="error">{err}</Notice>}
        <Button type="submit" disabled={busy}>
          {busy ? "Submitting…" : "Submit application"}
        </Button>
      </form>
    </Card>
  );
}

function PlanManager({
  sub,
  reload,
  setNotice,
}: {
  sub: Subscription;
  reload: () => Promise<void>;
  setNotice: (s: string) => void;
}) {
  const v = sub.vendor;
  const expiry = formatDate(v.sub_expires_at);
  // Captured once per mount so render stays pure.
  const [now] = useState(() => Date.now());
  const expiresAt = new Date(v.sub_expires_at).getTime();
  const withinRenewWindow = isNaN(expiresAt) || expiresAt - now < 7 * 24 * 3600 * 1000;

  if (v.vendor_status === "rejected") {
    return (
      <div className="space-y-4">
        <Notice tone="info">
          Your last application wasn&apos;t approved. Check your details and submit again. Any plan payment was refunded to
          your Grinbid wallet.
        </Notice>
        <ApplyForm resubmit onDone={async () => { setNotice("Application resubmitted."); await reload(); }} />
      </div>
    );
  }

  const status = v.subscription_status;
  const canPay =
    (v.vendor_status === "pending" || v.vendor_status === "approved") &&
    status !== "paid_pending" &&
    (status !== "active" || withinRenewWindow);

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted">Your plan</p>
            <p className="text-lg font-bold text-primary">
              {planLabel(sub.plan)} · {formatNaira(sub.price)} / month
            </p>
          </div>
          <StatusPill status={status} vendorStatus={v.vendor_status} />
        </div>
        <p className="mt-3 text-sm text-muted">
          {status === "active" && expiry && (v.auto_renew ? `Renews on ${expiry}.` : `Ends on ${expiry}. Auto-renew is off.`)}
          {status === "past_due" &&
            `Your plan ended on ${expiry}. Renew within ${sub.grace_days} days to keep your Verified badge.`}
          {status === "expired" && "Your plan has ended. Renew any time to turn your seller tools back on."}
          {status === "paid_pending" &&
            "Payment received. Your plan and Verified badge start as soon as your application is approved. If it isn't approved, we'll refund you to your Grinbid wallet."}
          {status === "inactive" && v.vendor_status === "pending" &&
            "Your application is submitted. Pay now and your plan starts as soon as it's approved. If it isn't approved, we'll refund you to your Grinbid wallet."}
          {status === "inactive" && v.vendor_status === "approved" && "You're approved. Pay to turn on your seller plan."}
        </p>
      </Card>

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
  const tone = status === "active" ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900";
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${tone}`}>{label}</span>;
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
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState<"" | "monnify" | "wallet">("");
  const [err, setErr] = useState("");
  const walletOk = sub.wallet_balance >= sub.price;
  const price = formatNaira(sub.price);

  const payMonnify = async () => {
    setErr("");
    setBusy("monnify");
    try {
      const session = await api<{ monnifyResponse?: { checkoutUrl?: string } }>("POST", "/vendor/subscription/pay", {
        method: "monnify",
        redirect_url: `${window.location.origin}/subscribe`,
      });
      const url = session?.monnifyResponse?.checkoutUrl;
      if (!url) throw new ApiError("Couldn't start the payment. Please try again.", 0, null);
      window.location.assign(url);
    } catch (error) {
      setErr(errorText(error));
      setBusy("");
    }
  };

  const payWallet = async () => {
    setErr("");
    setBusy("wallet");
    try {
      await api("POST", "/vendor/subscription/pay", { method: "wallet" });
      setNotice(`Paid ${price} from your Grinbid wallet.`);
      await reload();
    } catch (error) {
      setErr(errorText(error));
    } finally {
      setBusy("");
    }
  };

  return (
    <Card>
      <h2 className="text-lg font-bold text-primary">Pay for 1 month ({price})</h2>
      <label className="mt-4 flex items-start gap-3 text-sm text-primary">
        <input type="checkbox" className="mt-1 h-4 w-4" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        <span>
          I understand my {planLabel(sub.plan)} plan costs {price} a month and renews automatically from my Grinbid
          wallet or saved card until I turn off auto-renew on this page. I agree to the seller plan terms below.
        </span>
      </label>
      {err && <div className="mt-4"><Notice tone="error">{err}</Notice></div>}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button disabled={!agree || busy !== ""} onClick={payMonnify}>
          {busy === "monnify" ? "Opening checkout…" : "Pay with card or bank transfer"}
        </Button>
        <Button variant="secondary" disabled={!agree || !walletOk || busy !== ""} onClick={payWallet}>
          {busy === "wallet" ? "Paying…" : `Pay from wallet (${formatNaira(sub.wallet_balance)})`}
        </Button>
      </div>
      {!walletOk && (
        <p className="mt-2 text-xs text-muted">Your wallet balance isn&apos;t enough to pay from it.</p>
      )}
      <p className="mt-3 text-xs text-muted">Card and bank transfer payments are processed securely by Monnify.</p>
    </Card>
  );
}

function RenewalSettings({ sub, reload }: { sub: Subscription; reload: () => Promise<void> }) {
  const v = sub.vendor;
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const cardLabel = useMemo(
    () => (v.has_saved_card ? `${v.card_type || "Card"} ending ${v.card_last4}` : ""),
    [v.has_saved_card, v.card_type, v.card_last4],
  );

  const update = async (body: Record<string, unknown>) => {
    setBusy(true);
    setErr("");
    try {
      await api("PATCH", "/vendor/subscription", body);
      await reload();
    } catch (error) {
      setErr(errorText(error));
    } finally {
      setBusy(false);
    }
  };

  const removeCard = async () => {
    setBusy(true);
    setErr("");
    try {
      await api("DELETE", "/vendor/subscription/card");
      await reload();
    } catch (error) {
      setErr(errorText(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card>
      <h2 className="text-lg font-bold text-primary">Renewal</h2>
      <label className="mt-4 flex items-center justify-between gap-4 text-sm">
        <span>
          <span className="block font-medium text-primary">Renew automatically every month</span>
          <span className="text-muted">We try your chosen method first, then the other one.</span>
        </span>
        <input
          type="checkbox"
          className="h-5 w-5"
          disabled={busy}
          checked={v.auto_renew}
          onChange={(e) => update({ auto_renew: e.target.checked })}
        />
      </label>
      {v.auto_renew && (
        <fieldset className="mt-4 space-y-2 text-sm" disabled={busy}>
          <label className="flex items-center gap-2">
            <input type="radio" checked={v.renewal_method === "wallet"} onChange={() => update({ renewal_method: "wallet" })} />
            Grinbid wallet
          </label>
          <label className={`flex items-center gap-2 ${v.has_saved_card ? "" : "text-muted"}`}>
            <input
              type="radio"
              disabled={!v.has_saved_card}
              checked={v.renewal_method === "card"}
              onChange={() => update({ renewal_method: "card" })}
            />
            {v.has_saved_card ? cardLabel : "Saved card (pay once by card to save it)"}
          </label>
        </fieldset>
      )}
      {v.has_saved_card && (
        <div className="mt-4">
          <Button variant="ghost" disabled={busy} onClick={removeCard}>
            Remove saved card
          </Button>
        </div>
      )}
      {err && <div className="mt-4"><Notice tone="error">{err}</Notice></div>}
    </Card>
  );
}

function Terms() {
  return (
    <section className="space-y-2 text-xs leading-relaxed text-muted">
      <h2 className="text-sm font-semibold text-primary">Seller plan terms</h2>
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
    </section>
  );
}
