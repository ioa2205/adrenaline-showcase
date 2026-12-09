"use client";

import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, REGIONS, STORES, type Lang, type Store } from "@/data/brand";
import { BY_ID } from "@/data/catalog";
import { MESSAGE, type Dict } from "@/data/translations";
import { formatPhone, isValidPhone, money } from "@/lib/format";
import { DUR, EASE } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/scroll";
import { tashkentDay, tashkentNow } from "@/lib/time";
import { bag, undoStore, UNDO_MS, useBag, type BagItem } from "@/state/bag";
import { useLang } from "@/state/lang";
import { goTo, ui, useUI } from "@/state/ui";
import { Photo } from "@/components/ui/Photo";
import { useDialog } from "./useDialog";

type Order = { id: string; text: string; url: string };

// Six digits from the clock: short enough to say on the phone, no letters to confuse (1/I, 0/O).
const newOrderId = () => `KM-${String(Math.floor(Date.now() / 1000) % 1_000_000).padStart(6, "0")}`;
/** Seconds of undo left (0..UNDO_MS/1000). */
const undoLeft = (until: number) => Math.max(0, until - Date.now()) / 1000;

export function BagDrawer() {
  const { bag: open } = useUI();
  return <AnimatePresence>{open && <Drawer />}</AnimatePresence>;
}

function Drawer() {
  const { lang, t } = useLang();
  const { bagView } = useUI();
  const b = useBag();
  const panel = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const reduced = prefersReducedMotion();
  useDialog(true, panel, ui.closeBag);

  const view = bagView === "done" && order ? "done" : bagView === "checkout" && b.items.length ? "checkout" : "bag";

  const finish = () => {
    bag.clear();
    setOrder(null);
    ui.closeBag();
    ui.setBagView("bag");
  };

  return (
    <div className="fixed inset-0 z-[60]">
      <motion.div
        className="absolute inset-0 bg-[rgb(17_20_24/0.5)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: DUR.ui, ease: EASE.ui }}
        onClick={view === "done" ? finish : ui.closeBag}
        aria-hidden="true"
      />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        tabIndex={-1}
        data-theme="classic"
        className="drawer surface"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: reduced ? 0 : 0.7, ease: EASE.cloth }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            className="flex h-full min-h-0 flex-col"
            initial={{ opacity: 0, x: view === "bag" ? -24 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: view === "bag" ? 24 : -24 }}
            transition={{ duration: reduced ? 0 : DUR.micro * 1.4, ease: EASE.ui }}
          >
            {view === "bag" && <BagView lang={lang} t={t} b={b} />}
            {view === "checkout" && (
              <Checkout
                lang={lang}
                t={t}
                b={b}
                onDone={(o) => {
                  setOrder(o);
                  ui.setBagView("done");
                }}
              />
            )}
            {view === "done" && order && <Done t={t} order={order} onFinish={finish} />}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

type B = ReturnType<typeof useBag>;

function Head({ title, children, onClose }: { title: string; children?: ReactNode; onClose: () => void }) {
  const { t } = useLang();
  return (
    <div className="drawer-head hair-b">
      <div className="flex min-w-0 items-baseline gap-3">
        {children}
        <h2 id="bag-title" className="f-serif t-h3">
          {title}
        </h2>
      </div>
      <button type="button" onClick={onClose} className="stitch-link t-micro">
        {t.nav.close} <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}

/** Free delivery as a seam being sewn: the thread runs to the free-delivery mark. */
function FreeSeam({ b, t, lang }: { b: B; t: Dict; lang: Lang }) {
  return (
    <div className="px-[var(--m)] pb-5 pt-4 md:px-8">
      <p className="t-small tnum flex justify-between gap-4">
        <span>{b.free ? t.bag.freeReached : t.bag.toFree(money(b.toFree, lang))}</span>
        <span className="text-[var(--fg-2)]">{money(BRAND.delivery.freeFrom, lang)}</span>
      </p>
      <div className="free-seam mt-3" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(b.progress * 100)} aria-label={t.bag.delivery}>
        <motion.span className="free-seam-fill" initial={false} animate={{ scaleX: b.progress }} transition={{ duration: DUR.reveal, ease: EASE.cloth }} />
      </div>
    </div>
  );
}

function BagView({ lang, t, b }: { lang: Lang; t: Dict; b: B }) {
  const undo = undoStore.use();
  const leave = (id: string, theme: "classic" | "sport") => {
    ui.closeBag();
    setTimeout(() => goTo(id, theme), 60);
  };
  return (
    <>
      <Head title={t.bag.title} onClose={ui.closeBag}>
        {b.count > 0 && <span className="t-micro tnum text-[var(--fg-2)]">{t.bag.items(b.count)}</span>}
      </Head>
      {b.items.length > 0 && <FreeSeam b={b} t={t} lang={lang} />}
      <div className="drawer-body" data-lenis-prevent>
        {b.items.length === 0 ? (
          <div className="px-[var(--m)] py-16 md:px-8">
            <p className="f-serif t-h2 max-w-[12ch]">{t.bag.empty}</p>
            <p className="t-body mt-4 text-[var(--fg-2)]">{t.bag.emptyNote}</p>
            <div className="mt-10 flex gap-10">
              <button type="button" onClick={() => leave("classic", "classic")} className="stitch-link f-serif t-h3">
                Classic
              </button>
              <button type="button" onClick={() => leave("sport", "sport")} className="stitch-link f-cond t-h3">
                Sport
              </button>
            </div>
          </div>
        ) : (
          <ul className="px-[var(--m)] md:px-8">
            <AnimatePresence initial={false}>
              {b.items.map((it) => (
                <motion.li
                  key={`${it.id}:${it.size}`}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: DUR.ui, ease: EASE.cloth }}
                  className="overflow-clip"
                >
                  <BagRow it={it} lang={lang} t={t} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
      <AnimatePresence>
        {undo && (
          <motion.div
            key={undo.until}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: DUR.micro, ease: EASE.ui }}
            className="drawer-undo"
            role="status"
          >
            <p className="t-small min-w-0 truncate">{t.bag.removed(BYNAME(undo.line.id, lang))}</p>
            <button type="button" onClick={bag.undo} className="stitch-link t-micro shrink-0">
              {t.bag.undo}
            </button>
            <motion.span
              className="drawer-undo-bar"
              initial={{ scaleX: (undoLeft(undo.until) * 1000) / UNDO_MS }}
              animate={{ scaleX: 0 }}
              transition={{ duration: undoLeft(undo.until), ease: "linear" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      {b.items.length > 0 && (
        <div className="drawer-foot hair-t">
          <Totals b={b} t={t} lang={lang} />
          <button type="button" className="btn-primary mt-5 w-full" onClick={() => ui.setBagView("checkout")}>
            {t.bag.checkout}
          </button>
        </div>
      )}
    </>
  );
}

const BYNAME = (id: number, lang: Lang) => BY_ID.get(id)?.name[lang] ?? "";

function BagRow({ it, lang, t }: { it: BagItem; lang: Lang; t: Dict }) {
  const p = it.product;
  return (
    <div className="hair-b grid grid-cols-[72px_minmax(0,1fr)] gap-4 py-5 md:grid-cols-[88px_minmax(0,1fr)]">
      <button type="button" onClick={() => ui.openSheet(p.id)} aria-label={t.product.open(p.name[lang])} className="block">
        <Photo photo={p.photos[0]} alt="" sizes="88px" className="aspect-[4/5] w-full object-cover" />
      </button>
      <div className="flex min-w-0 flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <p className="t-small min-w-0">{p.name[lang]}</p>
          <p className="t-small tnum shrink-0">{money(it.lineTotal, lang)}</p>
        </div>
        <p className="t-small mt-1 text-[var(--fg-2)]">
          {p.colour[lang]} · {t.bag.size(it.size)}
        </p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-3">
          <div className="flex items-center" role="group" aria-label={`${p.name[lang]}, ${t.bag.size(it.size)}`}>
            <button type="button" className="icon-btn" aria-label={t.bag.dec} onClick={() => bag.setQty(it.id, it.size, it.qty - 1)}>
              −
            </button>
            <span className="t-small tnum w-10 text-center" aria-live="polite">
              {it.qty}
            </span>
            <button type="button" className="icon-btn" aria-label={t.bag.inc} disabled={it.qty >= it.stock} onClick={() => bag.setQty(it.id, it.size, it.qty + 1)}>
              +
            </button>
          </div>
          <button type="button" onClick={() => bag.remove(it.id, it.size)} className="stitch-link t-micro text-[var(--fg-2)]">
            {t.bag.remove}
          </button>
        </div>
        {it.qty >= it.stock && <p className="t-micro mt-2 text-[var(--fg-2)]">{t.bag.maxStock}</p>}
      </div>
    </div>
  );
}

function Totals({ b, t, lang, pickup = false }: { b: B; t: Dict; lang: Lang; pickup?: boolean }) {
  const total = pickup ? b.subtotal : b.total;
  return (
    <dl className="t-small tnum grid grid-cols-[1fr_auto] gap-y-1.5">
      <dt className="text-[var(--fg-2)]">{t.bag.subtotal}</dt>
      <dd className="text-right">{money(b.subtotal, lang)}</dd>
      <dt className="text-[var(--fg-2)]">{t.bag.delivery}</dt>
      <dd className="text-right">{pickup ? t.checkout.pickup : b.fee ? money(b.fee, lang) : t.bag.free}</dd>
      <dt className="f-serif t-h3 mt-2">{t.bag.total}</dt>
      <dd className="f-serif t-h3 mt-2 text-right">{money(total, lang)}</dd>
    </dl>
  );
}

// ───────── Checkout ─────────

type Method = "delivery" | "pickup";
type Errors = Partial<Record<"name" | "phone" | "address" | "date" | "store", string>>;
const LAST_ORDER_HOUR = 20; // the manager confirms same-day orders until 20:00

function pickupOptions(lines: Set<string>, lang: Lang): { id: string; label: string; store: Store }[] {
  const mixed = lines.has("classic") && lines.has("sport");
  if (mixed) {
    const seen = new Set<string>();
    return STORES.filter((s) => s.pair && !seen.has(s.pair) && seen.add(s.pair)).map((s) => ({ id: s.pair!, label: `${s.name[lang]} · Classic + Sport`, store: s }));
  }
  const line = lines.has("sport") ? "sport" : "classic";
  return STORES.filter((s) => s.line === line).map((s) => ({ id: s.id, label: s.name[lang], store: s }));
}

function Checkout({ lang, t, b, onDone }: { lang: Lang; t: Dict; b: B; onDone: (o: Order) => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [method, setMethod] = useState<Method>("delivery");
  const [region, setRegion] = useState(0);
  const [address, setAddress] = useState("");
  const [date, setDate] = useState<string | null>(null);
  const [picked, setStore] = useState<string | null>(null);
  const [comment, setComment] = useState("");
  const [tried, setTried] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  // Delivery dates: today + 6, in Tashkent time; today closes at 20:00.
  const days = useMemo(() => {
    const late = tashkentNow().h >= LAST_ORDER_HOUR;
    return Array.from({ length: 7 }, (_, i) => ({ ...tashkentDay(i), off: i, disabled: i === 0 && late }));
  }, []);
  const options = useMemo(() => pickupOptions(b.lines, lang), [b.lines, lang]);
  const mixed = b.lines.has("classic") && b.lines.has("sport");
  // A store that no longer fits the bag (lines changed) is simply not chosen.
  const store = options.some((o) => o.id === picked) ? picked : null;

  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = t.checkout.err.name;
  if (!isValidPhone(phone)) errors.phone = t.checkout.err.phone;
  if (method === "delivery") {
    if (address.trim().length < 4) errors.address = t.checkout.err.address;
    if (!date) errors.date = t.checkout.err.date;
  } else if (!store) errors.store = t.checkout.err.store;
  const show = (k: keyof Errors) => (tried ? errors[k] : undefined);

  const dayLabel = (d: (typeof days)[number]) => `${t.time.weekdays[d.wd]}, ${d.d} ${t.time.months[d.m]}`;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const first = (["name", "phone", "address", "date", "store"] as const).find((k) => errors[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    const m = MESSAGE[lang];
    const id = newOrderId();
    const d = days.find((x) => x.key === date);
    const opt = options.find((o) => o.id === store);
    const lines = [
      m.hello(id),
      "",
      ...b.items.map((it) => m.line(it.product.name[lang], it.product.colour[lang], it.size, it.qty, money(it.lineTotal, lang), it.product.sku)),
      "",
      `${m.subtotal}: ${money(b.subtotal, lang)}`,
      ...(method === "pickup" ? [] : [`${m.delivery}: ${b.fee ? money(b.fee, lang) : m.free}`]),
      `${m.total}: ${money(method === "pickup" ? b.subtotal : b.total, lang)}`,
      "",
      method === "delivery" ? m.deliver(REGIONS[region][lang], address.trim(), d ? dayLabel(d) : "") : m.pickup(opt?.label ?? ""),
      `${m.name}: ${name.trim()}`,
      `${m.phone}: ${formatPhone(phone)}`,
      ...(comment.trim() ? [`${m.comment}: ${comment.trim()}`] : []),
      m.pay,
    ];
    const text = lines.join("\n");
    const url = `https://t.me/${BRAND.telegram.manager}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    onDone({ id, text, url });
  };

  return (
    <>
      <Head title={t.checkout.title} onClose={ui.closeBag}>
        <button type="button" onClick={() => ui.setBagView("bag")} className="stitch-link t-micro text-[var(--fg-2)]">
          <span aria-hidden="true">←</span> {t.checkout.back}
        </button>
      </Head>
      <div className="drawer-body" data-lenis-prevent>
        <form id="checkout" ref={form} onSubmit={submit} noValidate className="space-y-8 px-[var(--m)] py-8 md:px-8">
          <Field label={t.checkout.name} error={show("name")} htmlFor="co-name">
            <input id="co-name" data-field="name" className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!show("name")} />
          </Field>
          <Field label={t.checkout.phone} error={show("phone")} htmlFor="co-phone">
            <input
              id="co-phone"
              data-field="phone"
              className="field tnum"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => {
                const raw = e.target.value;
                setPhone(raw.length < 5 && "+998 ".startsWith(raw) ? "+998 " : formatPhone(raw));
              }}
              aria-invalid={!!show("phone")}
            />
          </Field>

          <fieldset>
            <legend className="t-micro">{t.checkout.method}</legend>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {(["delivery", "pickup"] as const).map((k) => (
                <button key={k} type="button" aria-pressed={method === k} onClick={() => setMethod(k)} className="choice">
                  {t.checkout[k]}
                </button>
              ))}
            </div>
          </fieldset>

          {method === "delivery" ? (
            <>
              <Field label={t.checkout.region} htmlFor="co-region">
                <select id="co-region" className="field" value={region} onChange={(e) => setRegion(Number(e.target.value))}>
                  {REGIONS.map((r, i) => (
                    <option key={r.en} value={i}>
                      {r[lang]}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={t.checkout.address} error={show("address")} htmlFor="co-address">
                <input
                  id="co-address"
                  data-field="address"
                  className="field"
                  autoComplete="street-address"
                  placeholder={t.checkout.addressPh}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  aria-invalid={!!show("address")}
                />
              </Field>
              <fieldset>
                <legend className="t-micro flex w-full justify-between">
                  <span>{t.checkout.date}</span>
                  {show("date") && <span className="text-[var(--accent-ink)] normal-case tracking-normal">{show("date")}</span>}
                </legend>
                <div className="mt-3 grid grid-cols-7 gap-1">
                  {days.map((d, i) => (
                    <button
                      key={d.key}
                      type="button"
                      data-field={i === days.findIndex((x) => !x.disabled) ? "date" : undefined}
                      disabled={d.disabled}
                      aria-pressed={date === d.key}
                      aria-label={dayLabel(d)}
                      onClick={() => setDate(d.key)}
                      className="choice choice-day tnum"
                    >
                      <span className="t-micro block">{d.off === 0 ? t.checkout.today : d.off === 1 ? t.checkout.tomorrow : t.time.weekdays[d.wd]}</span>
                      <span className="mt-1 block text-[18px] leading-none">{d.d}</span>
                    </button>
                  ))}
                </div>
                <p className="t-small mt-3 text-[var(--fg-2)]">{t.checkout.managerHours}</p>
              </fieldset>
            </>
          ) : (
            <fieldset>
              <legend className="t-micro flex w-full justify-between">
                <span>{t.checkout.store}</span>
                {show("store") && <span className="text-[var(--accent-ink)] normal-case tracking-normal">{show("store")}</span>}
              </legend>
              {mixed && <p className="t-small mt-2 text-[var(--fg-2)]">{t.checkout.mixedNote}</p>}
              <div className="mt-3" role="radiogroup" aria-label={t.checkout.store}>
                {options.map((o, i) => (
                  <label key={o.id} className="store-opt hair-b">
                    <input
                      type="radio"
                      name="store"
                      value={o.id}
                      data-field={i === 0 ? "store" : undefined}
                      checked={store === o.id}
                      onChange={() => setStore(o.id)}
                      className="store-radio"
                    />
                    <span className="t-body min-w-0 flex-1">{o.label}</span>
                    <span className="t-small text-[var(--fg-2)]">{o.store.region === "regions" ? t.stores.regions : t.stores.classicTashkent}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <Field label={`${t.checkout.comment} · ${t.checkout.optional}`} htmlFor="co-comment">
            <textarea id="co-comment" className="field min-h-24 resize-y" value={comment} onChange={(e) => setComment(e.target.value)} />
          </Field>

          <div>
            <p className="t-micro">{t.checkout.payment}</p>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {["Click", "Payme"].map((x) => (
                <div key={x} className="pay-chip">
                  <span className="t-body font-medium">{x}</span>
                  <span className="t-micro text-[var(--fg-2)]">{t.checkout.ready}</span>
                </div>
              ))}
            </div>
            <p className="t-small mt-3 text-[var(--fg-2)]">{t.checkout.payNote}</p>
          </div>
        </form>
      </div>
      <div className="drawer-foot hair-t">
        <Totals b={b} t={t} lang={lang} pickup={method === "pickup"} />
        <button type="submit" form="checkout" className="btn-primary mt-5 w-full">
          {t.checkout.submit}
        </button>
      </div>
    </>
  );
}

function Field({ label, error, htmlFor, children }: { label: string; error?: string; htmlFor: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="t-micro flex justify-between gap-4">
        <span>{label}</span>
        {error && <span className="text-[var(--accent-ink)] normal-case tracking-normal">{error}</span>}
      </label>
      <div className="mt-3">{children}</div>
    </div>
  );
}

// ───────── Done ─────────

function Done({ t, order, onFinish }: { t: Dict; order: Order; onFinish: () => void }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(order.text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = order.text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
  };
  return (
    <>
      <Head title={t.checkout.doneTitle(order.id)} onClose={onFinish} />
      <div className="drawer-body" data-lenis-prevent>
        <div className="px-[var(--m)] py-8 md:px-8">
          <p className="t-body max-w-[40ch]">{t.checkout.doneNote}</p>
          <pre className="t-small mt-6 whitespace-pre-wrap bg-[var(--bg-2)] p-4 font-sans">{order.text}</pre>
        </div>
      </div>
      <div className="drawer-foot hair-t grid gap-2">
        <a href={order.url} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
          {t.checkout.openTg}
        </a>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={copy} className="choice" aria-live="polite">
            {copied ? `${t.checkout.copied} ✓` : t.checkout.copy}
          </button>
          <button type="button" onClick={onFinish} className="choice">
            {t.checkout.done}
          </button>
        </div>
      </div>
    </>
  );
}
