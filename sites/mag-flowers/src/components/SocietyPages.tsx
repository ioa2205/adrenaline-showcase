"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { BRAND } from "@/data/brand";
import { BY_REQUEST_EDITIONS } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { ISSUE_COPY, SECTION_PAGES } from "@/data/issue";
import { useLanguage } from "@/context/LanguageContext";
import { EASE_OUT, Reveal } from "@/components/ui";
import { getTashkentTodayIso } from "@/lib/tashkent";

const FIELD =
  "h-12 w-full bg-paper px-4 text-[16px] text-ink outline-none transition-shadow placeholder:text-ink-soft/70 focus:shadow-[inset_0_-2px_0_0_var(--color-peony)]";

export function SocietyPages() {
  const { lang } = useLanguage();
  const s = ISSUE_COPY[lang].society;
  const t = TRANSLATIONS[lang];
  const bq = t.banquets;

  const [eventIdx, setEventIdx] = useState(0);
  const [scaleIdx, setScaleIdx] = useState(0);
  const [date, setDate] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildBrief = () =>
    [
      bq.telegramHeader,
      "──────────────────",
      `${bq.eventTypeLabel}: ${bq.eventTypes[eventIdx]}`,
      `${bq.scaleLabel}: ${bq.scales[scaleIdx]}`,
      date ? `${bq.dateLabel}: ${date}` : null,
      `${bq.phoneLabel.replace(/\s*\*$/, "")}: ${phone.trim()}`,
      comment.trim() ? `${bq.commentLabel}: ${comment.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const validate = () => {
    const ok = phone.replace(/\D/g, "").length >= 9;
    setError(!ok);
    return ok;
  };

  const send = () => {
    if (!validate()) return;
    window.open(
      `https://t.me/${BRAND.telegramOrderHandle}?text=${encodeURIComponent(buildBrief())}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const copy = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildBrief());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable: the Telegram button still works */
    }
  };

  const chip = (active: boolean) =>
    `px-3.5 py-2.5 text-left text-[15px] leading-tight transition-colors ${
      active ? "bg-midnight text-paper" : "bg-paper text-ink hover:bg-porcelain"
    }`;

  return (
    <section id="society" className="bg-paper-deep">
      {/* Full-bleed opener */}
      <div className="relative h-[78svh] min-h-[520px] overflow-hidden bg-midnight text-paper">
        <motion.div
          initial={{ scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 2.2, ease: EASE_OUT }}
          className="absolute inset-0"
        >
          <Image
            src={BRAND.banquetImage}
            alt={s.title}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/25 to-midnight/10" />
        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-between px-4 pt-24 pb-10 sm:px-8 lg:px-12 lg:pb-16">
          <div className="flex items-center justify-between text-paper/80">
            <span className="label">{s.kicker}</span>
            <span className="folio">{SECTION_PAGES.society}</span>
          </div>
          <Reveal>
            <h2 className="masthead-type max-w-5xl font-display text-[56px] leading-[0.92] font-normal tracking-[-0.03em] italic sm:text-[88px] lg:text-[128px]">
              {s.title}
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.55] text-paper/85 sm:text-[18px]">{s.dek}</p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-24">
        {/* RSVP card */}
        <Reveal className="lg:col-span-7">
          <div className="bg-porcelain p-5 sm:p-8 lg:p-10">
            <p className="label text-peony">{s.formKicker}</p>
            <h3 className="mt-2 font-display text-[32px] leading-[1.05] italic sm:text-[44px]">{s.formTitle}</h3>

            <form
              className="mt-8 space-y-7"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              noValidate
            >
              <fieldset>
                <legend className="label text-ink-soft">{bq.eventTypeLabel}</legend>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {bq.eventTypes.map((label, i) => (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={eventIdx === i}
                      onClick={() => setEventIdx(i)}
                      className={chip(eventIdx === i)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="label text-ink-soft">{bq.scaleLabel}</legend>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {bq.scales.map((label, i) => (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={scaleIdx === i}
                      onClick={() => setScaleIdx(i)}
                      className={chip(scaleIdx === i)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="label text-ink-soft">{bq.dateLabel}</span>
                  <input
                    type="date"
                    value={date}
                    min={getTashkentTodayIso()}
                    onChange={(e) => setDate(e.target.value)}
                    className={`${FIELD} mt-2`}
                  />
                </label>
                <label className="block">
                  <span className="label text-ink-soft">{bq.phoneLabel}</span>
                  <input
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    placeholder={bq.phonePlaceholder}
                    aria-invalid={error}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError(false);
                    }}
                    className={`${FIELD} mt-2 ${error ? "shadow-[inset_0_-2px_0_0_var(--color-peony)]" : ""}`}
                  />
                </label>
              </div>

              <label className="block">
                <span className="label text-ink-soft">{bq.commentLabel}</span>
                <textarea
                  value={comment}
                  rows={3}
                  placeholder={bq.commentPlaceholder}
                  onChange={(e) => setComment(e.target.value)}
                  className={`${FIELD} mt-2 h-auto resize-none py-3`}
                />
              </label>

              {error && (
                <p role="alert" className="text-[15px] text-peony">
                  {bq.validationError}
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="label inline-flex h-12 items-center justify-center gap-2 bg-midnight px-6 text-paper sm:flex-1 transition-colors hover:bg-peony"
                >
                  {bq.sendBriefBtn}
                  <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={copy}
                  className="label inline-flex h-12 items-center justify-center gap-2 bg-paper-deep px-6 text-ink transition-colors hover:bg-satin"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4 stroke-[1.5]" />}
                  <span aria-live="polite">{copied ? bq.copiedLabel : bq.copyBriefBtn}</span>
                </button>
              </div>
            </form>
          </div>
        </Reveal>

        {/* By request */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="label text-ink-soft">{t.catalog.byRequestEyebrow}</p>
            <h3 className="mt-2 font-display text-[30px] leading-[1.05] sm:text-[38px]">{t.catalog.byRequestTitle}</h3>
            <p className="mt-3 text-[16px] leading-[1.55] text-ink-soft">{s.byRequestDek}</p>
          </Reveal>
          <ul className="mt-6">
            {BY_REQUEST_EDITIONS.map((item, i) => {
              const copyItem = item[lang];
              const href = `https://t.me/${BRAND.telegramOrderHandle}?text=${encodeURIComponent(
                `${t.catalog.byRequestCta}: ${copyItem.name}`
              )}`;
              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, delay: i * 0.06, ease: EASE_OUT }}
                  className="border-t border-ink/12 last:border-b"
                >
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 py-5"
                  >
                    <span className="folio w-7 shrink-0 pt-1 text-[16px] text-peony">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[22px] leading-[1.15] transition-colors group-hover:text-peony sm:text-[24px]">
                        {copyItem.name}
                      </span>
                      <span className="mt-1 block text-[14px] leading-[1.5] text-ink-soft">{copyItem.caption}</span>
                      <span className="label mt-2 inline-flex items-center gap-1.5 text-ink">
                        {t.catalog.byRequestCta}
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" />
                      </span>
                    </span>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
