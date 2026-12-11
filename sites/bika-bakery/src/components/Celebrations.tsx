"use client";

import Image from "next/image";
import React, { useState } from "react";
import { BRAND, formatDdMmYyyy, getTashkentNowParts } from "@/data/brand";
import { CATALOG } from "@/data/catalog";
import { COPY } from "@/data/copy";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { useIsClient } from "@/lib/useIsClient";

const GUESTS = ["10", "20", "40", "80+"];

const field =
  "h-[52px] w-full bg-porcelain/55 px-4 text-[16px] text-ink placeholder:text-ink/40 outline-none transition-colors duration-300 focus:bg-porcelain";

export function Celebrations() {
  const { lang } = useLanguage();
  const c = COPY[lang].celebrations;
  const mounted = useIsClient();
  const [eventIdx, setEventIdx] = useState(0);
  const [guests, setGuests] = useState("20");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const dCake = CATALOG.find((m) => m.id === "d-cake");
  const napoleon = CATALOG.find((m) => m.id === "napoleon");
  const wholeD = dCake?.variants.find((v) => v.key === "whole")?.price ?? null;
  const wholeN = napoleon?.variants.find((v) => v.key === "whole")?.price ?? null;
  const minDate = mounted ? getTashkentNowParts().todayIso : undefined;

  const message = () =>
    [
      c.telegramHeader,
      "",
      `${c.eventLabel}: ${c.eventTypes[eventIdx] ?? c.eventTypes[0]}`,
      `${c.guestsLabel}: ${guests}`,
      date ? `${c.dateLabel}: ${formatDdMmYyyy(date)}` : null,
      name.trim() ? `${c.nameLabel}: ${name.trim()}` : null,
      `${c.phoneLabel}: ${phone.trim()}`,
      notes.trim() ? `${c.notesLabel}: ${notes.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");

  const valid = () => {
    if (phone.replace(/\D/g, "").length < 9) {
      setError(c.validation);
      return false;
    }
    setError(null);
    return true;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid()) return;
    window.open(
      `https://t.me/${BRAND.telegramOrderHandle}?text=${encodeURIComponent(message())}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const copy = async () => {
    if (!valid()) return;
    try {
      await navigator.clipboard.writeText(message());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section
      id="celebrations"
      data-tone="light"
      className="relative bg-pink py-[14vh] text-claret lg:py-[18vh]"
    >
      <div className="grid gap-14 page-x lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h2 className="f-condensed max-w-[9ch] text-[clamp(64px,16vw,104px)] leading-[0.88] font-[340] lg:text-[clamp(96px,9.6vw,184px)]">
            {c.title}
          </h2>
          <p className="mt-8 max-w-[40ch] text-[16px] leading-[1.6] text-claret/85 lg:mt-10 lg:text-[18px]">
            {c.lead}
          </p>
          <dl className="mt-8 grid max-w-[460px] grid-cols-2 gap-x-6 text-[15px] lg:mt-10">
            <div>
              <dt className="text-claret/65">{c.wholeFrom}</dt>
              <dd className="f-semi mt-1 text-[26px] tabular">{formatPrice(wholeD, lang)}</dd>
            </div>
            <div>
              <dt className="text-claret/65">{napoleon?.[lang].name}</dt>
              <dd className="f-semi mt-1 text-[26px] tabular">{formatPrice(wholeN, lang)}</dd>
            </div>
          </dl>
          <div className="relative mt-14 hidden aspect-[3/2] max-w-[520px] overflow-hidden lg:block">
            <Image
              src="/images/atelier-catering.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <form onSubmit={submit} noValidate className="lg:sticky lg:top-[12vh] lg:col-span-5 lg:col-start-8 lg:self-start lg:pt-4">
          <h3 className="f-semi text-[30px] leading-tight lg:text-[36px]">{c.formTitle}</h3>

          <fieldset className="mt-8">
            <legend className="text-[14px] text-claret/70">{c.eventLabel}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {c.eventTypes.map((ev, i) => (
                <button
                  key={ev}
                  type="button"
                  aria-pressed={eventIdx === i}
                  onClick={() => setEventIdx(i)}
                  className={`h-10 px-4 text-[15px] transition-colors duration-300 ${
                    eventIdx === i ? "bg-claret text-porcelain" : "bg-porcelain/45 text-claret hover:bg-porcelain/80"
                  }`}
                >
                  {ev}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <fieldset>
              <legend className="text-[14px] text-claret/70">{c.guestsLabel}</legend>
              <div className="mt-3 flex gap-2">
                {GUESTS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={guests === g}
                    onClick={() => setGuests(g)}
                    className={`h-10 flex-1 text-[15px] tabular transition-colors duration-300 ${
                      guests === g ? "bg-claret text-porcelain" : "bg-porcelain/45 text-claret hover:bg-porcelain/80"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="block">
              <span className="text-[14px] text-claret/70">{c.dateLabel}</span>
              <input
                type="date"
                min={minDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={`${field} mt-3 h-10 tabular`}
              />
            </label>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-[14px] text-claret/70">{c.nameLabel}</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={c.namePlaceholder}
                autoComplete="name"
                className={`${field} mt-2`}
              />
            </label>
            <label className="block">
              <span className="text-[14px] text-claret/70">{c.phoneLabel} *</span>
              <input
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={c.phonePlaceholder}
                autoComplete="tel"
                aria-invalid={!!error}
                aria-describedby={error ? "celebration-error" : undefined}
                className={`${field} mt-2 tabular`}
              />
            </label>
          </div>

          <label className="mt-4 block">
            <span className="text-[14px] text-claret/70">{c.notesLabel}</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={c.notesPlaceholder}
              rows={3}
              className={`${field} mt-2 h-auto resize-none py-3`}
            />
          </label>

          <p id="celebration-error" role="alert" className="mt-3 min-h-[22px] text-[14px] text-claret">
            {error}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button
              type="submit"
              className="h-12 bg-claret px-6 text-[15px] font-medium text-porcelain transition-colors duration-300 hover:bg-cocoa"
            >
              {c.submit}
            </button>
            <a href={`tel:${BRAND.phoneRaw}`} className="link-under text-[15px]">
              {c.call}
            </a>
            <button type="button" onClick={copy} className="link-draw text-[15px] text-claret/80">
              {copied ? c.copied : c.copy}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
